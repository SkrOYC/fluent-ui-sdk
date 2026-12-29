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

// 1. Pack @fluent-ui-sdk/tokens and import it from an isolated temp directory with zero workspace hoisting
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
  fs.mkdirSync(extractDir, { recursive: true });
  execFileSync("tar", ["-xzf", path.join(tmpDir, tarballs[0]), "-C", extractDir], {
    stdio: "pipe",
  });

  const entryPath = path.join(extractDir, "package/dist/index.js");
  const cssPath = path.join(extractDir, "package/dist/tokens.css");
  if (!fs.existsSync(entryPath) || !fs.existsSync(cssPath)) {
    fail("Packed @fluent-ui-sdk/tokens is missing dist/index.js or dist/tokens.css");
  }

  // Run node from /tmp with no node_modules ancestor to prove zero external runtime dependencies
  const out = execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `import { fluentThemes, generateTokensCss } from ${JSON.stringify(entryPath)};
       const lightCount = Object.keys(fluentThemes.light).length;
       const css = generateTokensCss();
       if (lightCount < 450 || !css.includes(":host")) process.exit(2);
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

// 3. Verify Solid default export is compiled JS (no raw JSX syntax)
const solidButtonJs = path.join(repoRoot, "packages/solid/dist/button/index.js");
if (!fs.existsSync(solidButtonJs)) {
  fail("Missing packages/solid/dist/button/index.js (run build first)");
}
const solidSrc = fs.readFileSync(solidButtonJs, "utf8");
if (solidSrc.includes("<UiButton")) {
  fail("packages/solid/dist/button/index.js still contains raw JSX instead of compiled JS");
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
  "Pack & consumer contract smoke test passed (tokens isolated import, Angular Ivy partial, Solid compiled JS, Svelte .d.ts bindings).",
);
