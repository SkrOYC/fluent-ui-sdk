import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = resolve(import.meta.dirname, "../../..");
const PACKAGES_DIR = join(ROOT, "packages");
const ADAPTER_PACKAGES = new Set(["react", "svelte", "vue", "solid", "web", "angular"]);
const STRICT_TEST_PACKAGES = new Set([...ADAPTER_PACKAGES, "primitives"]);

function walk(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === ".turbo") {
      continue;
    }
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      entries.push(...walk(full));
    } else if (/\.(ts|tsx|js|mjs|svelte|vue)$/.test(name)) {
      entries.push(full);
    }
  }
  return entries;
}

export function checkVuePropTypeAssertions(relFile, content) {
  const found = [];
  const sf = ts.createSourceFile(relFile, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  function visit(node) {
    if (ts.isAsExpression(node)) {
      const typeNode = node.type;
      const isAllowed =
        ts.isTypeReferenceNode(typeNode) &&
        ts.isIdentifier(typeNode.typeName) &&
        (typeNode.typeName.text === "const" || typeNode.typeName.text === "PropType");
      if (!isAllowed) {
        const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
        found.push(
          `${relFile} [vue-proptype-only-assertion]: Line ${line + 1}: Vue's oxlint override only permits "as PropType<...>" and "as const". Found disallowed assertion "${node.getText(sf)}".`,
        );
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return found;
}

export function checkFileContent(relFile, content, { pkgName, isTestDir = false }) {
  const violations = [];
  const isAdapter = ADAPTER_PACKAGES.has(pkgName);
  const requiresStrictTests = STRICT_TEST_PACKAGES.has(pkgName);
  const isTestFile = /\.(test|spec)\.(ts|tsx|js)$/.test(relFile);
  const isTest = isTestFile || isTestDir;

  function addViolation(rule, message) {
    violations.push(`${relFile} [${rule}]: ${message}`);
  }

  if (!isTestDir && relFile.endsWith("Fixture.svelte")) {
    addViolation(
      "no-test-fixture-in-src",
      `Test fixture .svelte files must live under packages/<fw>/test/, not packages/<fw>/src/. Move this fixture into packages/svelte/test/ and update the test import.`,
    );
  }

  if (/from\s+["'](?:\.\.\/){2,}packages\//.test(content)) {
    addViolation(
      "no-cross-package-relative-import",
      `Do not use relative imports across package boundaries. Import from the public package entry "@fluent-ui-sdk/<pkg>/<entry>".`,
    );
  }

  if (/["']@ui-sdk\/core\/internal\//.test(content)) {
    addViolation(
      "no-ui-sdk-internal",
      `Never import "@ui-sdk/core/internal/*". Use public "@ui-sdk/core" or "@ui-sdk/<fw>/<component>" entries.`,
    );
  }

  const barrelMatch = content.match(/from\s+["']@ui-sdk\/(react|svelte|vue|solid|angular)["']/);
  if (barrelMatch) {
    addViolation(
      "no-ui-sdk-root-barrel",
      `Do not import from "@ui-sdk/${barrelMatch[1]}" root. Import the per-component entry "@ui-sdk/${barrelMatch[1]}/<component>" or "@ui-sdk/${barrelMatch[1]}/primitive".`,
    );
  }

  if (!isTest && /\/\/\s*(?:TODO|FIXME|HACK|temporary|wait for)\b/i.test(content)) {
    addViolation(
      "no-excuse-comments",
      `Remove excuse/workaround comments. Encode invariants in tests/lints or record architectural trade-offs in docs/adr/.`,
    );
  }

  if (/\b(?:as\s+never|as\s+unknown\s+as)\b/.test(content)) {
    addViolation(
      "no-type-escape-hatch",
      `Do not use "as never" or "as unknown as" type casts. Declare proper component/prop types or runtime guards instead.`,
    );
  }

  if (pkgName === "vue" && !isTest && relFile.endsWith("/index.ts")) {
    violations.push(...checkVuePropTypeAssertions(relFile, content));
  }

  if (requiresStrictTests && isTestFile && !/__UI_SDK_STRICT__\s*=\s*true/.test(content)) {
    addViolation(
      "require-ui-sdk-strict-in-tests",
      `Enable "globalThis.__UI_SDK_STRICT__ = true" in every @ui-sdk test file.`,
    );
  }

  if (isAdapter && !isTest) {
    const codeNoComments = content
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/(^|[^:])\/\/.*/g, "$1");
    if (
      /role\s*=\s*["'](?:button|dialog|grid|listbox|menu|option|radiogroup|slider|switch|tab|tablist|toolbar|tree)["']/.test(
        codeNoComments,
      )
    ) {
      addViolation(
        "no-handrolled-aria-in-adapter",
        `Framework adapters must not hand-roll interactive ARIA roles. Use "@ui-sdk/${pkgName}/<component>" or define a primitive in "packages/primitives".`,
      );
    }

    if (
      /\b(?:onKeyDown|onkeydown|onKeyUp|onkeyup|onKeyPress|onkeypress|tabIndex|tabindex)\b/.test(
        codeNoComments,
      ) ||
      /(?:@|on:|\()key(?:down|up|press)\b/.test(codeNoComments) ||
      /addEventListener\s*\(\s*["']key(?:down|up|press)["']/.test(codeNoComments) ||
      /\.focus\s*\(/.test(codeNoComments)
    ) {
      addViolation(
        "no-keyboard-logic-in-adapter",
        `Keyboard and focus handling belong in "@ui-sdk/*" or "packages/primitives", never in framework adapters.`,
      );
    }

    if (
      /\b(?:setTimeout|setInterval|requestAnimationFrame)\s*\(/.test(codeNoComments) ||
      /\b(?:Date\.now|performance\.now)\s*\(/.test(codeNoComments)
    ) {
      addViolation(
        "no-timers-or-clocks-in-adapter",
        `Timers and clocks belong in "@ui-sdk/*" or "packages/primitives" (via injected clocks), never in framework adapters.`,
      );
    }

    if (
      /\bstyle\s*=\s*[{"']/.test(codeNoComments) ||
      /(?::style\b|\[style(?:\.|\])|\[ngStyle\])/.test(codeNoComments)
    ) {
      addViolation(
        "no-inline-styles-in-adapter",
        `Keep styling exclusively in "packages/styles" targeting [data-slot] and data-* attributes; do not use inline styles in adapters.`,
      );
    }

    if (/from\s+["']\.\.\/[^/"']+\/(?!index(?:\.(?:js|ts|tsx|svelte|vue))?["'])/.test(content)) {
      addViolation(
        "no-sibling-private-relative-import",
        `Import sibling components through their public entry ("../<component>/index.js"), never internal files.`,
      );
    }

    if (
      relFile.endsWith(".svelte") &&
      /<script[^>]*\bmodule\b[^>]*>[\s\S]*?\$state\b/.test(content)
    ) {
      addViolation(
        "no-module-level-svelte-state",
        `Never declare $state in <script module>: it leaks across SSR requests. Use component state or setContext/getContext.`,
      );
    }
  }

  return violations;
}

function runCli() {
  const violations = [];
  for (const pkgName of readdirSync(PACKAGES_DIR)) {
    const pkgDir = join(PACKAGES_DIR, pkgName);
    if (!statSync(pkgDir).isDirectory()) continue;

    for (const [subDir, isTestDir] of [
      ["src", false],
      ["test", true],
    ]) {
      const targetDir = join(pkgDir, subDir);
      try {
        if (!statSync(targetDir).isDirectory()) continue;
      } catch {
        continue;
      }
      for (const file of walk(targetDir)) {
        const relFile = relative(ROOT, file);
        const content = readFileSync(file, "utf8");
        violations.push(...checkFileContent(relFile, content, { pkgName, isTestDir }));
      }
    }
  }

  if (violations.length > 0) {
    console.error("Boundary check failed:\n");
    for (const v of violations) {
      console.error(`  - ${v}`);
    }
    process.exit(1);
  }

  console.log("Boundary check passed (0 violations).");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runCli();
}
