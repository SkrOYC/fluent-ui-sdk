import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const PKG_DIR = resolve(import.meta.dirname, "..");
const SRC_DIR = join(PKG_DIR, "src");
const COMP_DIR = join(SRC_DIR, "components");
const TOKENS_CSS = resolve(PKG_DIR, "../tokens/dist/tokens.css");
const MANIFEST_JSON = resolve(PKG_DIR, "../parity-spec/manifest.json");

const RUNTIME_UI_SDK_VARS = new Set([
  "--slider-indicator-start",
  "--slider-indicator-size",
  "--slider-thumb-position",
  "--color-picker-color",
]);

const PHYSICAL_DIRECTIONAL_RE =
  /(?:^|[\s;{])(?:border-left(?:-color|-width|-style)?|border-right(?:-color|-width|-style)?|border-(?:top|bottom)-(?:left|right)-radius|margin-left|margin-right|padding-left|padding-right|scroll-margin-left|scroll-margin-right|scroll-padding-left|scroll-padding-right|left|right)\s*:|(?:^|[\s;{])(?:text-align|float|clear)\s*:\s*(?:left|right)\b/;

const IMPORTANT_RE = /!important\b/i;
const RAW_Z_INDEX_RE = /(?:^|[\s;{])z-index\s*:\s*-?\d+/i;
const HARDCODED_COLOR_RE =
  /(?:^|[\s:(,])(?:#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|(?:rgba?|hsla?|oklch|oklab|hwb|lab|lch)\s*\()/i;

const errors = [];

function stripCommentsAndStrings(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/url\(\s*[^)]*\)/gi, "url()");
}

function stripCommentsOnly(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function checkBalancedBraces(file, css) {
  const cleaned = stripCommentsAndStrings(css);
  let depth = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth < 0) {
        errors.push(`${relative(PKG_DIR, file)}: unexpected closing brace "}"`);
        return;
      }
    }
  }
  if (depth !== 0) {
    errors.push(`${relative(PKG_DIR, file)}: unbalanced braces (unclosed depth ${depth})`);
  }
}

function checkAllRulesLayered(
  file,
  cleanedCss,
  allowedLayerNames,
  allowTopLevelStatements = false,
) {
  let depth = 0;
  let segment = "";
  for (let i = 0; i < cleanedCss.length; i++) {
    const ch = cleanedCss[i];
    if (depth === 0) {
      if (ch === "{") {
        const prelude = segment.trim();
        const layerMatch = prelude.match(/^@layer\s+([a-zA-Z0-9_-]+)$/);
        if (!layerMatch || !allowedLayerNames.has(layerMatch[1])) {
          errors.push(
            `${relative(PKG_DIR, file)}: unlayered top-level rule "${prelude.slice(0, 60)}" must be wrapped inside @layer ${[...allowedLayerNames].join(" or @layer ")} { ... }`,
          );
        }
        segment = "";
        depth++;
      } else if (ch === ";") {
        const stmt = segment.trim();
        if (
          stmt.length > 0 &&
          (!allowTopLevelStatements || !/^@(?:import|charset|layer)\b/.test(stmt))
        ) {
          errors.push(
            `${relative(PKG_DIR, file)}: unexpected top-level statement "${stmt.slice(0, 60)}"`,
          );
        }
        segment = "";
      } else {
        segment += ch;
      }
    } else {
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
    }
  }
  const trailing = segment.trim();
  if (trailing.length > 0) {
    errors.push(
      `${relative(PKG_DIR, file)}: trailing top-level content "${trailing.slice(0, 60)}"`,
    );
  }
}

if (!existsSync(TOKENS_CSS)) {
  console.error(`Missing tokens stylesheet at ${TOKENS_CSS}. Build @fluent-ui-sdk/tokens first.`);
  process.exit(1);
}

const tokensCss = readFileSync(TOKENS_CSS, "utf8");
const definedTokens = new Set([...tokensCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]));

const manifest = JSON.parse(readFileSync(MANIFEST_JSON, "utf8"));
// "radio" is the item sub-part of the "radio-group" component in manifest.json.
const componentIds = new Set([...manifest.components.map((c) => c.id), "radio"]);

const pkgJson = JSON.parse(readFileSync(join(PKG_DIR, "package.json"), "utf8"));
const pkgExports = pkgJson.exports ?? {};

const basePath = join(SRC_DIR, "base.css");
const baseCss = readFileSync(basePath, "utf8");
const baseNoComments = stripCommentsOnly(baseCss);
const baseCleaned = stripCommentsAndStrings(baseCss);
checkBalancedBraces(basePath, baseCss);
checkAllRulesLayered(basePath, baseCleaned, new Set(["fluent-base", "fluent"]), true);
const layerOrderMatch = baseNoComments.match(
  /@layer\s+ui-sdk\s*,\s*fluent-tokens\s*,\s*fluent-base\s*,\s*fluent\s*;/,
);
const firstImportIdx = baseNoComments.indexOf("@import");
const firstBraceIdx = baseNoComments.indexOf("{");
if (!layerOrderMatch) {
  errors.push(
    "src/base.css: must declare explicit layer order @layer ui-sdk, fluent-tokens, fluent-base, fluent;",
  );
} else if (
  (firstImportIdx !== -1 && layerOrderMatch.index > firstImportIdx) ||
  (firstBraceIdx !== -1 && layerOrderMatch.index > firstBraceIdx)
) {
  errors.push(
    "src/base.css: @layer ui-sdk, fluent-tokens, fluent-base, fluent; must precede @import and rule blocks",
  );
}
if (!/@layer\s+fluent-base\s*\{/.test(baseNoComments)) {
  errors.push("src/base.css: must declare @layer fluent-base { ... }");
}
if (!/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/.test(baseNoComments)) {
  errors.push("src/base.css: must declare centralized @media (prefers-reduced-motion: reduce)");
}
if (!/@media\s*\(\s*forced-colors\s*:\s*active\s*\)/.test(baseNoComments)) {
  errors.push("src/base.css: must declare baseline @media (forced-colors: active) focus ring");
}
if (IMPORTANT_RE.test(baseCleaned)) {
  errors.push("src/base.css: !important is disallowed");
}
if (HARDCODED_COLOR_RE.test(baseCleaned)) {
  errors.push(
    "src/base.css: hardcoded color literal is disallowed; use Fluent tokens or system colors",
  );
}

const baseLocalDefs = new Set(
  [...baseNoComments.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]),
);
for (const def of baseLocalDefs) {
  definedTokens.add(def);
}

const allPath = join(SRC_DIR, "all.css");
const allCss = readFileSync(allPath, "utf8");
const allImports = [...allCss.matchAll(/@import\s+["']([^"']+)["']\s*;/g)].map((m) => m[1]);
const importedSet = new Set(allImports);

for (const relImport of allImports) {
  const target = resolve(dirname(allPath), relImport);
  if (!existsSync(target)) {
    errors.push(`src/all.css: broken @import "${relImport}"`);
  }
}

for (const [expKey, expTarget] of Object.entries(pkgExports)) {
  if (typeof expTarget === "string" && expTarget.endsWith(".css")) {
    const resolvedTarget = resolve(PKG_DIR, expTarget);
    if (!existsSync(resolvedTarget)) {
      errors.push(`package.json: dangling CSS export "${expKey}" -> "${expTarget}" does not exist`);
    }
  }
}

const componentFiles = readdirSync(COMP_DIR)
  .filter((f) => f.endsWith(".css"))
  .toSorted();

for (const fileName of componentFiles) {
  const fullPath = join(COMP_DIR, fileName);
  const css = readFileSync(fullPath, "utf8");
  const noCommentsCss = stripCommentsOnly(css);
  const cleanedCss = stripCommentsAndStrings(css);
  checkBalancedBraces(fullPath, css);
  checkAllRulesLayered(fullPath, cleanedCss, new Set(["fluent"]));

  if (!/@layer\s+fluent\s*\{/.test(noCommentsCss)) {
    errors.push(`src/components/${fileName}: must declare @layer fluent { ... }`);
  }

  const expectedImport = `./components/${fileName}`;
  if (!importedSet.has(expectedImport)) {
    errors.push(`src/all.css: missing @import "${expectedImport}";`);
  }

  const expectedExport = `./${fileName}`;
  if (pkgExports[expectedExport] !== `./src/components/${fileName}`) {
    errors.push(`package.json: missing or mismatched export "${expectedExport}"`);
  }

  if (IMPORTANT_RE.test(cleanedCss)) {
    errors.push(`src/components/${fileName}: !important is disallowed`);
  }

  const rawZMatch = cleanedCss.match(RAW_Z_INDEX_RE);
  if (rawZMatch) {
    errors.push(
      `src/components/${fileName}: raw numeric "${rawZMatch[0].trim()}" is disallowed; use var(--fluent-z-*) tokens from base.css`,
    );
  }

  const colorMatch = cleanedCss.match(HARDCODED_COLOR_RE);
  if (colorMatch) {
    errors.push(
      `src/components/${fileName}: hardcoded color "${colorMatch[0].trim()}" is disallowed; use Fluent design tokens`,
    );
  }

  const physMatch = cleanedCss.match(PHYSICAL_DIRECTIONAL_RE);
  if (physMatch) {
    errors.push(
      `src/components/${fileName}: physical directional CSS property "${physMatch[0].trim()}" is disallowed; use RTL-safe logical properties (*-inline-start / *-inline-end / inset-inline*).`,
    );
  }

  for (const fluentMatch of noCommentsCss.matchAll(/\[data-fluent=["']([a-z0-9-]+)["']\]/g)) {
    const attrVal = fluentMatch[1];
    const matchesKnown = [...componentIds].some(
      (id) => attrVal === id || attrVal.startsWith(`${id}-`),
    );
    if (!matchesKnown) {
      errors.push(
        `src/components/${fileName}: orphaned [data-fluent="${attrVal}"] selector does not map to any component id in packages/parity-spec/manifest.json.`,
      );
    }
  }

  const localDefs = new Set(
    [...noCommentsCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]),
  );
  for (const match of noCommentsCss.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) {
    const token = match[1];
    if (!definedTokens.has(token) && !localDefs.has(token) && !RUNTIME_UI_SDK_VARS.has(token)) {
      errors.push(
        `src/components/${fileName}: unknown CSS token "${token}" (not in @fluent-ui-sdk/tokens)`,
      );
    }
  }
}

for (const match of baseNoComments.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) {
  const token = match[1];
  if (!definedTokens.has(token) && !RUNTIME_UI_SDK_VARS.has(token)) {
    errors.push(`src/base.css: unknown CSS token "${token}" (not in @fluent-ui-sdk/tokens)`);
  }
}

if (errors.length > 0) {
  console.error("Styles verification failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Verified ${componentFiles.length} component stylesheets + base.css + all.css against ${definedTokens.size} Fluent tokens, @layer scoping, z-index tokens, color discipline, logical RTL properties, and manifest selectors (0 errors).`,
);
