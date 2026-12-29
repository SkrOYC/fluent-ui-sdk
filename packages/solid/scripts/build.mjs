import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "@solidjs/compiler";

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(pkgRoot, "dist");

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

fs.rmSync(distDir, { recursive: true, force: true });
execFileSync("pnpm", ["exec", "tsc", "-p", "tsconfig.json"], {
  cwd: pkgRoot,
  stdio: "inherit",
});

for (const fullPath of walk(distDir)) {
  if (!fullPath.endsWith(".jsx")) continue;
  const source = fs.readFileSync(fullPath, "utf8");
  const result = transform(source, {
    filename: fullPath,
    generate: "dom",
    moduleName: "@solidjs/web",
  });
  const jsPath = fullPath.replace(/\.jsx$/, ".js");
  fs.writeFileSync(jsPath, result.code, "utf8");
}
