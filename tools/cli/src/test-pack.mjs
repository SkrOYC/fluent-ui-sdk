import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

function fail(message) {
  console.error(`Pack/consumer smoke test failed: ${message}`);
  process.exit(1);
}

// 1. Pack @fluent-ui-sdk/tokens and import it by package name from an isolated temp directory with zero workspace hoisting
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "fluent-ui-sdk-pack-"));
try {
  const tokensPkgDir = path.join(repoRoot, "packages/tokens");
  execFileSync("pnpm", ["pack", "--pack-destination", tmpDir], {
    cwd: tokensPkgDir,
    stdio: "pipe",
  });
  const tarballs = fs.readdirSync(tmpDir).filter((f) => f.endsWith(".tgz"));
  if (tarballs.length !== 1) {
    fail(`Expected 1 tokens tarball in ${tmpDir}, found ${tarballs.length}`);
  }
  const extractDir = path.join(tmpDir, "unpacked");
  const installedPkgDir = path.join(extractDir, "node_modules/@fluent-ui-sdk/tokens");
  fs.mkdirSync(installedPkgDir, { recursive: true });
  execFileSync(
    "tar",
    ["-xzf", path.join(tmpDir, tarballs[0]), "--strip-components=1", "-C", installedPkgDir],
    {
      stdio: "pipe",
    },
  );

  const entryPath = path.join(installedPkgDir, "dist/index.js");
  const cssPath = path.join(installedPkgDir, "dist/tokens.css");
  if (!fs.existsSync(entryPath) || !fs.existsSync(cssPath)) {
    fail("Packed @fluent-ui-sdk/tokens is missing dist/index.js or dist/tokens.css");
  }

  // Run node from /tmp resolving "@fluent-ui-sdk/tokens" via package.json exports with zero external runtime deps
  const out = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `import { fluentThemes, generateTokensCss } from "@fluent-ui-sdk/tokens";
       const lightCount = Object.keys(fluentThemes.light).length;
       const darkCount = Object.keys(fluentThemes.dark).length;
       const hcCount = Object.keys(fluentThemes["high-contrast"]).length;
       const css = generateTokensCss();
       if (lightCount < 450 || lightCount !== darkCount || lightCount !== hcCount || !css.includes(":host")) {
         process.exit(2);
       }
       console.log("ok:" + lightCount);`,
    ],
    { cwd: extractDir, encoding: "utf8" },
  );
  if (!out.trim().startsWith("ok:")) {
    fail(`Unexpected output importing packed tokens: ${out}`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// 2. Verify Angular emits Ivy partial declarations (ɵɵngDeclareDirective), not full AOT (ɵɵdefineDirective)
const angularButtonJs = path.join(repoRoot, "packages/angular/dist/button/index.js");
if (!fs.existsSync(angularButtonJs)) {
  fail("Missing packages/angular/dist/button/index.js (run build first)");
}
const angularSrc = fs.readFileSync(angularButtonJs, "utf8");
if (!angularSrc.includes("ɵɵngDeclareDirective")) {
  fail(
    "packages/angular/dist/button/index.js does not contain ɵɵngDeclareDirective (Ivy partial mode required)",
  );
}
if (angularSrc.includes("ɵɵdefineDirective")) {
  fail(
    "packages/angular/dist/button/index.js contains full AOT ɵɵdefineDirective instead of Ivy partial compilation",
  );
}

// 3. Verify every Solid default export is valid compiled ESM JS (no raw JSX syntax)
const solidDistDir = path.join(repoRoot, "packages/solid/dist");
if (!fs.existsSync(solidDistDir)) {
  fail("Missing packages/solid/dist (run build first)");
}
const solidJsFiles = fs
  .readdirSync(solidDistDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join(solidDistDir, d.name, "index.js"))
  .filter((p) => fs.existsSync(p));
if (solidJsFiles.length < 42) {
  fail(`Expected at least 42 Solid dist/*/index.js files, found ${solidJsFiles.length}`);
}
for (const file of solidJsFiles) {
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (err) {
    fail(
      `${path.relative(repoRoot, file)} is not valid compiled JS (possible raw JSX): ${String(err)}`,
    );
  }
}

// 4. Verify Svelte emitted .d.ts preserves $bindable() Bindings generic and strips runtime bodies
const svelteDialogDts = path.join(repoRoot, "packages/svelte/dist/dialog/Dialog.svelte.d.ts");
const svelteInlineDts = path.join(repoRoot, "packages/svelte/dist/drawer/inline-context.d.ts");
if (!fs.existsSync(svelteDialogDts) || !fs.existsSync(svelteInlineDts)) {
  fail("Missing Svelte dist declaration files");
}
if (!fs.readFileSync(svelteDialogDts, "utf8").includes('"open"')) {
  fail('packages/svelte/dist/dialog/Dialog.svelte.d.ts does not preserve "open" Bindings generic');
}
if (fs.readFileSync(svelteInlineDts, "utf8").includes("setContext(")) {
  fail("packages/svelte/dist/drawer/inline-context.d.ts contains runtime implementation code");
}

console.log(
  `Pack & consumer contract smoke test passed (tokens isolated package import, Angular Ivy partial, ${solidJsFiles.length} Solid compiled JS modules, Svelte .d.ts bindings).`,
);
