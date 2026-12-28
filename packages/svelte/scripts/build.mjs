import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { preprocess } from "svelte/compiler";
import ts from "typescript";

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(pkgRoot, "src");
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

function isExcluded(relPath) {
  return relPath.endsWith(".test.ts") || relPath.endsWith("Fixture.svelte");
}

function buildSvelteDeclaration(source) {
  const lines = ['import type { Component } from "svelte";'];
  const typeExportRe =
    /^export\s+(?:type|interface)\s+[^\n;]+(?:\{[\s\S]*?\}|[\s\S]*?;)/gm;
  const scriptMatches = [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  for (const match of scriptMatches) {
    const body = match[1] ?? "";
    for (const typeMatch of body.matchAll(typeExportRe)) {
      lines.push(typeMatch[0].trim());
    }
  }
  lines.push("declare const component: Component<Record<string, unknown>>;");
  lines.push("export default component;");
  return `${lines.join("\n")}\n`;
}

function buildTsDeclaration(source) {
  if (!source.includes("createParts(")) {
    return source;
  }
  const lines = ['import type { Component } from "svelte";'];
  const exportedNames = new Set();
  for (const m of source.matchAll(/export\s*\{([^}]+)\}(?!\s*from)/g)) {
    for (const part of m[1].split(",")) {
      const cleaned = part.trim().split(/\s+as\s+/).pop()?.trim();
      if (cleaned) exportedNames.add(cleaned);
    }
  }
  for (const name of exportedNames) {
    lines.push(`export declare const ${name}: Component<Record<string, unknown>>;`);
  }
  for (const m of source.matchAll(/export\s+type\s*\{[\s\S]*?\}\s*from\s*["'][^"']+["']\s*;?/g)) {
    lines.push(m[0].trim());
  }
  return `${lines.join("\n")}\n`;
}

async function main() {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  const files = walk(srcDir);
  for (const fullPath of files) {
    const relPath = path.relative(srcDir, fullPath).replaceAll("\\", "/");
    if (isExcluded(relPath)) continue;

    const source = fs.readFileSync(fullPath, "utf8");
    const outBase = path.join(distDir, relPath);
    fs.mkdirSync(path.dirname(outBase), { recursive: true });

    if (relPath.endsWith(".svelte")) {
      const processed = await preprocess(
        source,
        {
          script({ content, attributes }) {
            if (attributes.lang !== "ts") return { code: content };
            const out = ts.transpileModule(content, {
              compilerOptions: {
                module: ts.ModuleKind.ESNext,
                target: ts.ScriptTarget.ESNext,
                verbatimModuleSyntax: false,
              },
            });
            return { code: out.outputText };
          },
        },
        { filename: fullPath },
      );
      const cleanedCode = processed.code.replace(
        /<script([^>]*?)\s+lang=(["'])ts\2([^>]*)>/g,
        "<script$1$3>",
      );
      fs.writeFileSync(outBase, cleanedCode);
      fs.writeFileSync(`${outBase}.d.ts`, buildSvelteDeclaration(source));
    } else if (relPath.endsWith(".ts")) {
      const transpiled = ts.transpileModule(source, {
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ESNext,
          verbatimModuleSyntax: false,
        },
      });
      const jsOut = outBase.replace(/\.ts$/, ".js");
      const dtsOut = outBase.replace(/\.ts$/, ".d.ts");
      fs.writeFileSync(jsOut, transpiled.outputText);
      fs.writeFileSync(dtsOut, buildTsDeclaration(source));
    }
  }

  // Verify every package.json export target exists in dist/
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf8"));
  const missing = [];
  for (const [subpath, conds] of Object.entries(pkg.exports ?? {})) {
    for (const [cond, target] of Object.entries(conds)) {
      const resolved = path.join(pkgRoot, target);
      if (!fs.existsSync(resolved)) {
        missing.push(`${subpath} (${cond}) -> ${target}`);
      }
    }
  }
  if (missing.length > 0) {
    console.error("Missing built Svelte export targets:\n" + missing.join("\n"));
    process.exit(1);
  }

  // Run svelte-check to ensure full type safety during build
  execFileSync("pnpm", ["exec", "svelte-check", "--tsconfig", "./tsconfig.json"], {
    cwd: pkgRoot,
    stdio: "inherit",
  });
}

await main();
