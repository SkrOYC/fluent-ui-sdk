import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "../../..");
const manifestPath = join(ROOT, "packages/parity-spec/manifest.json");
const paritySpecDistPath = join(ROOT, "packages/parity-spec/dist/index.js");

if (!existsSync(paritySpecDistPath)) {
  console.error(
    'Cross-framework parity check failed:\n\n  - Missing packages/parity-spec/dist/index.js; run "pnpm run build" before "pnpm run parity".',
  );
  process.exit(1);
}

const { parseParityManifest } = await import(pathToFileURL(paritySpecDistPath).href);
const rawManifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const manifest = parseParityManifest(rawManifest);

const errors = [];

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

function collectExportTargets(value, out = []) {
  if (typeof value === "string") {
    out.push(value);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) {
      collectExportTargets(v, out);
    }
  }
  return out;
}

for (const pkgName of PUBLISHABLE_PACKAGES) {
  const pkgDir = join(ROOT, "packages", pkgName);
  const pkgPath = join(pkgDir, "package.json");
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
  if (pkg.publishConfig?.access !== "public") {
    errors.push(
      `packages/${pkgName}/package.json must declare "publishConfig": { "access": "public" }.`,
    );
  }
  if (typeof pkg.homepage !== "string" || !pkg.homepage.startsWith("https://")) {
    errors.push(`packages/${pkgName}/package.json must declare a valid "homepage" URL.`);
  }
  if (
    !pkg.repository ||
    typeof pkg.repository.url !== "string" ||
    typeof pkg.repository.directory !== "string"
  ) {
    errors.push(
      `packages/${pkgName}/package.json must declare "repository" with "url" and "directory".`,
    );
  }
  const bugsUrl = typeof pkg.bugs === "string" ? pkg.bugs : pkg.bugs?.url;
  if (typeof bugsUrl !== "string" || !bugsUrl.startsWith("https://")) {
    errors.push(`packages/${pkgName}/package.json must declare a valid "bugs" URL.`);
  }

  for (const [subpath, target] of Object.entries(pkg.exports ?? {})) {
    for (const relTarget of collectExportTargets(target)) {
      if (relTarget.includes("*")) continue;
      const absTarget = join(pkgDir, relTarget);
      if (!existsSync(absTarget)) {
        errors.push(
          `packages/${pkgName}/package.json export "${subpath}" points to missing file "${relTarget}".`,
        );
      }
    }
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

  if (comp.strategy === "custom-primitive") {
    const primKey = `./${comp.primitiveEntry}`;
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
  `Parity check passed (manifest v${manifest.version}): ${implemented.length}/${manifest.components.length} components verified across all ${manifest.frameworks.length} frameworks (${manifest.frameworks.join(", ")}), normalized variants, built dist exports, publish metadata, and @ui-sdk contract.`,
);
