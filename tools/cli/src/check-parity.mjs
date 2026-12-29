import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../../..");
const manifestPath = join(ROOT, "packages/parity-spec/manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

const errors = [];
if (typeof manifest.version !== "string" || !/^\d+\.\d+\.\d+$/.test(manifest.version)) {
  errors.push('packages/parity-spec/manifest.json must declare a semver "version" string.');
}

const implemented = manifest.components.filter((c) => c.status === "implemented");

const stylesPkg = JSON.parse(readFileSync(join(ROOT, "packages/styles/package.json"), "utf8"));
const primitivesPkg = JSON.parse(
  readFileSync(join(ROOT, "packages/primitives/package.json"), "utf8"),
);

const PUBLISHABLE_PACKAGES = [
  "angular",
  "parity-spec",
  "primitives",
  "react",
  "solid",
  "styles",
  "svelte",
  "tokens",
  "vue",
  "web",
];

for (const pkgName of PUBLISHABLE_PACKAGES) {
  const pkgPath = join(ROOT, "packages", pkgName, "package.json");
  if (!existsSync(pkgPath)) {
    errors.push(`Missing publishable package: packages/${pkgName}/package.json`);
    continue;
  }
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  if (!Array.isArray(pkg.files) || pkg.files.length === 0) {
    errors.push(
      `packages/${pkgName}/package.json must declare an explicit non-empty "files" array for clean npm packaging.`,
    );
  }
  if (typeof pkg.sideEffects !== "boolean" && !Array.isArray(pkg.sideEffects)) {
    errors.push(
      `packages/${pkgName}/package.json must declare "sideEffects" (boolean or string[]) for bundler tree-shaking.`,
    );
  }
}

const testExtByFw = {
  react: "index.test.tsx",
  solid: "index.test.tsx",
  svelte: "index.test.ts",
  vue: "index.test.ts",
  web: "index.test.ts",
  angular: "index.test.ts",
};

const uiSdkReactPkgPath = join(ROOT, "packages/react/node_modules/@ui-sdk/react/package.json");
let uiSdkReactExports = null;
if (!existsSync(uiSdkReactPkgPath)) {
  errors.push(
    `Missing installed upstream contract at ${uiSdkReactPkgPath}; run "pnpm install" before running parity checks.`,
  );
} else {
  uiSdkReactExports = JSON.parse(readFileSync(uiSdkReactPkgPath, "utf8")).exports ?? {};
}

for (const comp of implemented) {
  const exportKey = `./${comp.id}`;

  if (typeof comp.ssr !== "boolean") {
    errors.push(`Component "${comp.id}" is missing boolean "ssr" expectation in manifest.json.`);
  }
  if (!comp.variants || typeof comp.variants !== "object" || Array.isArray(comp.variants)) {
    errors.push(
      `Component "${comp.id}" must declare normalized object "variants" (Record<string, (string | number)[]>) in manifest.json.`,
    );
  }
  if (
    !comp.agent ||
    typeof comp.agent.supported !== "boolean" ||
    !["interactive", "read-only"].includes(comp.agent.mode)
  ) {
    errors.push(
      `Component "${comp.id}" is missing valid "agent": { supported, mode } metadata in manifest.json.`,
    );
  }

  if (comp.strategy === "wrap" && comp.uiSdkEntry && uiSdkReactExports) {
    const uiKey = `./${comp.uiSdkEntry}`;
    if (!uiSdkReactExports[uiKey]) {
      errors.push(
        `Upstream @ui-sdk/react contract drift: missing export "${uiKey}" required by "${comp.id}".`,
      );
    }
  }

  for (const fw of manifest.frameworks) {
    const pkgPath = join(ROOT, "packages", fw, "package.json");
    if (!existsSync(pkgPath)) {
      errors.push(`Missing framework package: packages/${fw}/package.json`);
      continue;
    }
    const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
    if (!pkg.exports || !pkg.exports[exportKey]) {
      errors.push(
        `packages/${fw}/package.json is missing export "${exportKey}" required by parity-spec for ${comp.upstreamName}.`,
      );
    }
    if (!pkg.exports || !pkg.exports["./agent"]) {
      errors.push(`packages/${fw}/package.json is missing "./agent" export.`);
    }

    const testFile = join(ROOT, "packages", fw, "src", comp.id, testExtByFw[fw]);
    if (!existsSync(testFile)) {
      errors.push(
        `Missing dedicated component test file: packages/${fw}/src/${comp.id}/${testExtByFw[fw]}`,
      );
    }
  }

  if (comp.cssFile) {
    const cssExport = `./${comp.cssFile}`;
    if (!stylesPkg.exports?.[cssExport]) {
      errors.push(
        `packages/styles/package.json is missing export "${cssExport}" for ${comp.upstreamName}.`,
      );
    }
    const cssFullPath = join(ROOT, "packages/styles/src/components", comp.cssFile);
    if (!existsSync(cssFullPath)) {
      errors.push(`Missing CSS file: packages/styles/src/components/${comp.cssFile}`);
    }
  }

  if (comp.strategy === "custom-primitive") {
    const primKey = `./${comp.primitiveEntry ?? comp.id}`;
    if (!primitivesPkg.exports?.[primKey]) {
      errors.push(
        `packages/primitives/package.json is missing export "${primKey}" for custom primitive ${comp.upstreamName}.`,
      );
    }
  }
}

if (errors.length > 0) {
  console.error("Cross-framework parity check failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Parity check passed (manifest v${manifest.version}): ${implemented.length}/${manifest.components.length} components verified across all ${manifest.frameworks.length} frameworks (${manifest.frameworks.join(", ")}), normalized variants, publish metadata, and @ui-sdk contract.`,
);
