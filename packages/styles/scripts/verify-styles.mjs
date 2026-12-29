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
  /(?:^|[\s;{])(?:border-left(?:-color|-width|-style)?|border-right(?:-color|-width|-style)?|border-(?:top|bottom)-(?:left|right)-radius|margin-left|margin-right|padding-left|padding-right|left|right)\s*:|(?:^|[\s;{])(?:text-align|float|clear)\s*:\s*(?:left|right)\b/;

const errors = [];

function stripCommentsAndStrings(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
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
checkBalancedBraces(basePath, baseCss);
if (!/@layer\s+fluent-base\s*\{/.test(baseNoComments)) {
  errors.push("src/base.css: must declare @layer fluent-base { ... }");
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

const componentFiles = readdirSync(COMP_DIR)
  .filter((f) => f.endsWith(".css"))
  .toSorted();

for (const fileName of componentFiles) {
  const fullPath = join(COMP_DIR, fileName);
  const css = readFileSync(fullPath, "utf8");
  const noCommentsCss = stripCommentsOnly(css);
  const cleanedCss = stripCommentsAndStrings(css);
  checkBalancedBraces(fullPath, css);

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

const baseLocalDefs = new Set(
  [...baseNoComments.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]),
);
for (const match of baseNoComments.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) {
  const token = match[1];
  if (!definedTokens.has(token) && !baseLocalDefs.has(token) && !RUNTIME_UI_SDK_VARS.has(token)) {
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
  `Verified ${componentFiles.length} component stylesheets + base.css + all.css against ${definedTokens.size} Fluent tokens, logical RTL properties, and manifest selectors (0 errors).`,
);
