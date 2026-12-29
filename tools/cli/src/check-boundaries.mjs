import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = resolve(import.meta.dirname, "../../..");
const PACKAGES_DIR = join(ROOT, "packages");
const ADAPTER_PACKAGES = new Set(["react", "svelte", "vue", "solid", "web", "angular"]);
const STRICT_TEST_PACKAGES = new Set([...ADAPTER_PACKAGES, "primitives"]);
const VUE_PROP_CONSTRUCTORS = new Set([
  "String",
  "Number",
  "Boolean",
  "Object",
  "Array",
  "Function",
]);
const ALLOWED_WEB_ROOT_IMPORTS = new Set(["createParts", "wrappedButton"]);
const PRIMITIVE_BANNED_GLOBALS = new Set([
  "window",
  "document",
  "setTimeout",
  "setInterval",
  "requestAnimationFrame",
  "Date",
  "performance",
]);
const EXCUSE_RE = /\b(?:TODO|FIXME|HACK|temporary|wait for)\b/i;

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

function getScriptKind(relFile) {
  if (relFile.endsWith(".tsx")) return ts.ScriptKind.TSX;
  if (relFile.endsWith(".js") || relFile.endsWith(".mjs")) return ts.ScriptKind.JS;
  return ts.ScriptKind.TS;
}

function extractScriptBlocks(relFile, content) {
  if (relFile.endsWith(".svelte") || relFile.endsWith(".vue")) {
    const blocks = [];
    for (const m of content.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
      if (m[1]) blocks.push(m[1]);
    }
    return blocks;
  }
  return [content];
}

function extractModuleImports(relFile, content) {
  const imports = [];
  const kind = getScriptKind(relFile);
  for (const block of extractScriptBlocks(relFile, content)) {
    const sf = ts.createSourceFile(relFile, block, ts.ScriptTarget.Latest, true, kind);
    function visit(node) {
      if (ts.isImportDeclaration(node) && ts.isStringLiteralLike(node.moduleSpecifier)) {
        const spec = node.moduleSpecifier.text;
        let named = null;
        const clause = node.importClause;
        if (
          clause &&
          !clause.name &&
          clause.namedBindings &&
          ts.isNamedImports(clause.namedBindings)
        ) {
          named = clause.namedBindings.elements.map((el) => (el.propertyName ?? el.name).text);
        }
        imports.push({ spec, named });
      } else if (
        ts.isExportDeclaration(node) &&
        node.moduleSpecifier &&
        ts.isStringLiteralLike(node.moduleSpecifier)
      ) {
        imports.push({ spec: node.moduleSpecifier.text, named: null });
      } else if (
        ts.isCallExpression(node) &&
        node.arguments.length >= 1 &&
        ts.isStringLiteralLike(node.arguments[0])
      ) {
        const expr = node.expression;
        const isDynamicImport = expr.kind === ts.SyntaxKind.ImportKeyword;
        const isRequire = ts.isIdentifier(expr) && expr.text === "require";
        if (isDynamicImport || isRequire) {
          imports.push({ spec: node.arguments[0].text, named: null });
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(sf);
  }
  return imports;
}

function isVuePropConstructorExpr(expr) {
  if (ts.isIdentifier(expr)) {
    return VUE_PROP_CONSTRUCTORS.has(expr.text);
  }
  if (ts.isArrayLiteralExpression(expr) && expr.elements.length > 0) {
    return expr.elements.every((el) => ts.isIdentifier(el) && VUE_PROP_CONSTRUCTORS.has(el.text));
  }
  return false;
}

function containsAnyOrUnknown(typeNodeToCheck) {
  if (
    typeNodeToCheck.kind === ts.SyntaxKind.AnyKeyword ||
    typeNodeToCheck.kind === ts.SyntaxKind.UnknownKeyword
  ) {
    return true;
  }
  let foundBad = false;
  ts.forEachChild(typeNodeToCheck, (child) => {
    if (!foundBad && containsAnyOrUnknown(child)) {
      foundBad = true;
    }
  });
  return foundBad;
}

export function checkVuePropTypeAssertions(relFile, content) {
  const found = [];
  const sf = ts.createSourceFile(relFile, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let hasVuePropTypeImport = false;
  for (const stmt of sf.statements) {
    if (
      ts.isImportDeclaration(stmt) &&
      ts.isStringLiteralLike(stmt.moduleSpecifier) &&
      stmt.moduleSpecifier.text === "vue" &&
      stmt.importClause?.namedBindings &&
      ts.isNamedImports(stmt.importClause.namedBindings)
    ) {
      for (const el of stmt.importClause.namedBindings.elements) {
        if ((el.propertyName ?? el.name).text === "PropType" && el.name.text === "PropType") {
          hasVuePropTypeImport = true;
        }
      }
    }
  }
  function visit(node) {
    if (ts.isAsExpression(node)) {
      const typeNode = node.type;
      const isConstAssertion =
        ts.isTypeReferenceNode(typeNode) &&
        ts.isIdentifier(typeNode.typeName) &&
        typeNode.typeName.text === "const";
      const typeArg =
        ts.isTypeReferenceNode(typeNode) && typeNode.typeArguments?.length === 1
          ? typeNode.typeArguments[0]
          : undefined;
      const isDisallowedTypeArg = typeArg !== undefined && containsAnyOrUnknown(typeArg);
      const isPropTypeAssertion =
        hasVuePropTypeImport &&
        ts.isTypeReferenceNode(typeNode) &&
        ts.isIdentifier(typeNode.typeName) &&
        typeNode.typeName.text === "PropType" &&
        typeArg !== undefined &&
        !isDisallowedTypeArg &&
        isVuePropConstructorExpr(node.expression);
      if (!isConstAssertion && !isPropTypeAssertion) {
        const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
        found.push(
          `${relFile} [vue-proptype-only-assertion]: Line ${line + 1}: Vue's oxlint override only permits "<Constructor> as PropType<T>" (imported from "vue", non-any/unknown) and "as const". Found disallowed assertion "${node.getText(sf)}".`,
        );
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return found;
}

function stripComments(content) {
  return content
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*/g, "$1");
}

function hasExcuseComment(relFile, content) {
  if (relFile.endsWith(".svelte") || relFile.endsWith(".vue")) {
    for (const m of content.matchAll(/<!--[\s\S]*?-->/g)) {
      if (EXCUSE_RE.test(m[0])) return true;
    }
  }
  for (const block of extractScriptBlocks(relFile, content)) {
    const scanner = ts.createScanner(
      ts.ScriptTarget.Latest,
      false,
      ts.LanguageVariant.Standard,
      block,
    );
    let token = scanner.scan();
    while (token !== ts.SyntaxKind.EndOfFileToken) {
      if (
        token === ts.SyntaxKind.SingleLineCommentTrivia ||
        token === ts.SyntaxKind.MultiLineCommentTrivia
      ) {
        if (EXCUSE_RE.test(scanner.getTokenText())) return true;
      }
      token = scanner.scan();
    }
  }
  return false;
}

function hasUseClientDirective(relFile, content) {
  const sf = ts.createSourceFile(
    relFile,
    content,
    ts.ScriptTarget.Latest,
    true,
    getScriptKind(relFile),
  );
  for (const stmt of sf.statements) {
    if (ts.isExpressionStatement(stmt) && ts.isStringLiteral(stmt.expression)) {
      if (stmt.expression.text === "use client") return true;
      continue;
    }
    break;
  }
  return false;
}

function hasStrictAssignment(relFile, content) {
  const sf = ts.createSourceFile(
    relFile,
    content,
    ts.ScriptTarget.Latest,
    true,
    getScriptKind(relFile),
  );
  let found = false;
  function visit(node) {
    if (found) return;
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      node.right.kind === ts.SyntaxKind.TrueKeyword
    ) {
      const lhs = node.left;
      if (
        (ts.isIdentifier(lhs) && lhs.text === "__UI_SDK_STRICT__") ||
        (ts.isPropertyAccessExpression(lhs) && lhs.name.text === "__UI_SDK_STRICT__")
      ) {
        found = true;
        return;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return found;
}

function hasPrimitiveAmbientGlobal(relFile, content) {
  const sf = ts.createSourceFile(
    relFile,
    content,
    ts.ScriptTarget.Latest,
    true,
    getScriptKind(relFile),
  );
  let found = false;
  function visit(node) {
    if (found) return;
    if (ts.isTypeNode(node) || ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
      return;
    }
    if (
      ts.isPropertyAccessExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === "Math" &&
      node.name.text === "random"
    ) {
      found = true;
      return;
    }
    if (ts.isIdentifier(node) && PRIMITIVE_BANNED_GLOBALS.has(node.text)) {
      const parent = node.parent;
      const isNonRef =
        (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
        (ts.isPropertyAssignment(parent) && parent.name === node) ||
        (ts.isMethodDeclaration(parent) && parent.name === node) ||
        (ts.isPropertySignature(parent) && parent.name === node) ||
        (ts.isBindingElement(parent) && parent.propertyName === node) ||
        (ts.isParameter(parent) && parent.name === node) ||
        (ts.isVariableDeclaration(parent) && parent.name === node);
      if (!isNonRef) {
        found = true;
        return;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return found;
}

function findSolidSpreadsAfterFluentAttrs(relFile, content) {
  const sf = ts.createSourceFile(
    relFile,
    content,
    ts.ScriptTarget.Latest,
    true,
    getScriptKind(relFile),
  );
  const violations = [];
  function checkAttrs(attrs) {
    let firstFluentAttr = null;
    for (const prop of attrs.properties) {
      if (ts.isJsxAttribute(prop)) {
        const name = prop.name.getText(sf);
        if (name.startsWith("data-") || name === "class") {
          if (firstFluentAttr === null) {
            firstFluentAttr = name;
          }
        }
      } else if (ts.isJsxSpreadAttribute(prop) && firstFluentAttr !== null) {
        const { line } = sf.getLineAndCharacterOfPosition(prop.getStart(sf));
        violations.push(
          `Line ${line + 1}: JSX spread "${prop.getText(sf)}" appears after "${firstFluentAttr}"`,
        );
      }
    }
  }
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      checkAttrs(node.attributes);
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return violations;
}

export function checkFileContent(relFile, content, { pkgName, isTestDir = false }) {
  const violations = [];
  const isAdapter = ADAPTER_PACKAGES.has(pkgName);
  const requiresStrictTests = STRICT_TEST_PACKAGES.has(pkgName);
  const isTestFile = /\.(test|spec)\.(ts|tsx|js)$/.test(relFile);
  const isTest = isTestFile || isTestDir;
  const codeNoComments = stripComments(content);

  function addViolation(rule, message) {
    violations.push(`${relFile} [${rule}]: ${message}`);
  }

  if (!isTestDir && relFile.endsWith("Fixture.svelte")) {
    addViolation(
      "no-test-fixture-in-src",
      `Test fixture .svelte files must live under packages/<fw>/test/, not packages/<fw>/src/. Move this fixture into packages/svelte/test/ and update the test import.`,
    );
  }

  const moduleImports = extractModuleImports(relFile, content);
  for (const { spec, named } of moduleImports) {
    if (/^(?:\.\.\/){2,}packages\//.test(spec)) {
      addViolation(
        "no-cross-package-relative-import",
        `Do not use relative imports across package boundaries ("${spec}"). Import from the public package entry "@fluent-ui-sdk/<pkg>/<entry>".`,
      );
    }

    if (spec.startsWith("@ui-sdk/core/internal/")) {
      addViolation(
        "no-ui-sdk-internal",
        `Never import "${spec}". Use public "@ui-sdk/core" or "@ui-sdk/<fw>/<component>" entries.`,
      );
    }

    const barrelMatch = spec.match(/^@ui-sdk\/(react|svelte|vue|solid|angular|web)$/);
    if (barrelMatch) {
      const isAllowedWebHelper =
        barrelMatch[1] === "web" &&
        Array.isArray(named) &&
        named.length > 0 &&
        named.every((name) => ALLOWED_WEB_ROOT_IMPORTS.has(name));
      if (!isAllowedWebHelper) {
        addViolation(
          "no-ui-sdk-root-barrel",
          `Do not import from "@ui-sdk/${barrelMatch[1]}" root. Import the per-component entry "@ui-sdk/${barrelMatch[1]}/<component>" or "@ui-sdk/${barrelMatch[1]}/primitive".`,
        );
      }
    }

    if (
      isAdapter &&
      !isTest &&
      /^\.\.\/[^/]+\/(?!index(?:\.(?:js|ts|tsx|svelte|vue))?$)/.test(spec)
    ) {
      addViolation(
        "no-sibling-private-relative-import",
        `Import sibling components through their public entry ("../<component>/index.js"), never internal files ("${spec}").`,
      );
    }
  }

  if (!isTest && hasExcuseComment(relFile, content)) {
    addViolation(
      "no-excuse-comments",
      `Remove excuse/workaround comments. Encode invariants in tests/lints or record architectural trade-offs in docs/adr/.`,
    );
  }

  if (/\b(?:as\s+never|as\s+unknown\s+as)\b/.test(codeNoComments)) {
    addViolation(
      "no-type-escape-hatch",
      `Do not use "as never" or "as unknown as" type casts. Declare proper component/prop types or runtime guards instead.`,
    );
  }

  if (!isTest) {
    if (
      /\b(?:innerHTML|outerHTML|insertAdjacentHTML|dangerouslySetInnerHTML)\b/.test(
        codeNoComments,
      ) ||
      /\bdocument\.write\s*\(/.test(codeNoComments) ||
      /\bv-html\b/.test(codeNoComments) ||
      /\{@html\b/.test(codeNoComments) ||
      /\[innerHTML\]/.test(codeNoComments)
    ) {
      addViolation(
        "no-unsafe-html-sinks",
        `Do not use unsafe HTML sinks (innerHTML, dangerouslySetInnerHTML, v-html, {@html}, [innerHTML], document.write) in package source.`,
      );
    }
  }

  if (pkgName === "primitives" && !isTest && hasPrimitiveAmbientGlobal(relFile, content)) {
    addViolation(
      "no-primitives-ambient-globals",
      `Primitives must not reference ambient window/document globals or uninjected timers; use element.ownerDocument or injected clocks.`,
    );
  }

  if (
    pkgName === "react" &&
    !isTest &&
    /^packages\/react\/src\/[^/]+\/index\.tsx?$/.test(relFile) &&
    !hasUseClientDirective(relFile, content)
  ) {
    addViolation(
      "require-react-use-client",
      `React client component entry "${relFile}" must start with the "use client"; directive.`,
    );
  }

  if (pkgName === "vue" && !isTest && relFile.endsWith("/index.ts")) {
    violations.push(...checkVuePropTypeAssertions(relFile, content));
  }

  if (pkgName === "solid" && !isTest && (relFile.endsWith(".tsx") || relFile.endsWith(".jsx"))) {
    for (const detail of findSolidSpreadsAfterFluentAttrs(relFile, content)) {
      addViolation(
        "no-solid-spread-after-fluent-attr",
        `${detail}. Place JSX prop spreads ({...rest}) before Fluent data-*/class attributes so callers cannot clobber Fluent styling hooks.`,
      );
    }
  }

  if (requiresStrictTests && isTestFile && !hasStrictAssignment(relFile, content)) {
    addViolation(
      "require-ui-sdk-strict-in-tests",
      `Enable "globalThis.__UI_SDK_STRICT__ = true" as executable code in every @ui-sdk test file.`,
    );
  }

  if (isAdapter && !isTest) {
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
