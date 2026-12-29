import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compile, preprocess } from "svelte/compiler";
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

function extractValueImportSpecifiers(source) {
  const specs = new Set();
  const scriptMatches = [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  for (const match of scriptMatches) {
    const body = match[1] ?? "";
    const sf = ts.createSourceFile("temp.ts", body, ts.ScriptTarget.ESNext, true);
    for (const stmt of sf.statements) {
      if (ts.isImportDeclaration(stmt) && !stmt.importClause?.isTypeOnly) {
        if (ts.isStringLiteral(stmt.moduleSpecifier)) {
          const clause = stmt.importClause;
          const hasValueBinding =
            Boolean(clause?.name) ||
            (clause?.namedBindings &&
              (ts.isNamespaceImport(clause.namedBindings) ||
                clause.namedBindings.elements.some((el) => !el.isTypeOnly)));
          if (hasValueBinding) {
            specs.add(stmt.moduleSpecifier.text);
          }
        }
      }
    }
  }
  return specs;
}

function buildSvelteDeclaration(source) {
  const lines = ['import type { Component } from "svelte";'];
  const scriptMatches = [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  let propsTypeExpr = "Record<string, unknown>";
  const bindableProps = [];

  for (const match of scriptMatches) {
    const body = match[1] ?? "";
    const sf = ts.createSourceFile("temp.ts", body, ts.ScriptTarget.ESNext, true);
    for (const stmt of sf.statements) {
      const text = stmt.getText(sf).trim();
      if (ts.isImportDeclaration(stmt)) {
        if (stmt.importClause?.isTypeOnly) {
          lines.push(text);
        } else if (
          stmt.importClause &&
          ts.isStringLiteral(stmt.moduleSpecifier) &&
          text.includes("@ui-sdk/svelte")
        ) {
          // Keep component type imports so ComponentProps<typeof Ui...> resolves
          lines.push(text.replace(/^import\s+/, "import type "));
        }
      } else if (ts.isTypeAliasDeclaration(stmt) || ts.isInterfaceDeclaration(stmt)) {
        lines.push(text);
        if (stmt.name.text === "Props") {
          propsTypeExpr = "Props";
        }
      } else if (ts.isVariableStatement(stmt)) {
        for (const decl of stmt.declarationList.declarations) {
          if (decl.initializer?.getText(sf).includes("$props(")) {
            if (decl.type) {
              propsTypeExpr = decl.type.getText(sf).trim();
            }
            if (ts.isObjectBindingPattern(decl.name)) {
              for (const el of decl.name.elements) {
                if (el.initializer?.getText(sf).includes("$bindable(")) {
                  const rawName = el.propertyName
                    ? el.propertyName.getText(sf)
                    : el.name.getText(sf);
                  const propName = rawName.replace(/^["']|["']$/g, "");
                  if (!bindableProps.includes(propName)) {
                    bindableProps.push(propName);
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  if (bindableProps.length > 0) {
    const bindingsUnion = bindableProps.map((name) => JSON.stringify(name)).join(" | ");
    lines.push(
      `declare const component: Component<${propsTypeExpr}, Record<string, never>, ${bindingsUnion}>;`,
    );
  } else {
    lines.push(`declare const component: Component<${propsTypeExpr}>;`);
  }
  lines.push("export default component;");
  return `${lines.join("\n")}\n`;
}

function buildTsDeclaration(source, relPath) {
  if (!source.includes("createParts(")) {
    const res = ts.transpileDeclaration(source, {
      fileName: relPath,
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ESNext,
        verbatimModuleSyntax: true,
      },
    });
    if (res.diagnostics && res.diagnostics.length > 0) {
      const messages = res.diagnostics.map((d) =>
        ts.flattenDiagnosticMessageText(d.messageText, "\n"),
      );
      throw new Error(`Failed to emit declaration for ${relPath}:\n${messages.join("\n")}`);
    }
    return res.outputText;
  }

  const sf = ts.createSourceFile(relPath, source, ts.ScriptTarget.ESNext, true);
  const importMap = new Map();
  const typeExports = [];
  let primitiveIdent = null;
  const tagMembers = [];
  const bindings = [];

  for (const stmt of sf.statements) {
    if (ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)) {
      const mod = stmt.moduleSpecifier.text;
      const named = stmt.importClause?.namedBindings;
      if (named && ts.isNamedImports(named)) {
        for (const el of named.elements) {
          importMap.set(el.name.text, {
            imported: (el.propertyName ?? el.name).text,
            mod,
          });
        }
      }
    } else if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (
          decl.initializer &&
          ts.isCallExpression(decl.initializer) &&
          ts.isIdentifier(decl.initializer.expression) &&
          decl.initializer.expression.text === "createParts" &&
          ts.isObjectBindingPattern(decl.name)
        ) {
          const [primArg, tagsArg] = decl.initializer.arguments;
          if (primArg && ts.isIdentifier(primArg)) {
            primitiveIdent = primArg.text;
          }
          if (tagsArg && ts.isObjectLiteralExpression(tagsArg)) {
            for (const prop of tagsArg.properties) {
              if (ts.isPropertyAssignment(prop) && ts.isStringLiteral(prop.initializer)) {
                const keyText = prop.name.getText(sf);
                const valText = JSON.stringify(prop.initializer.text);
                tagMembers.push(`  ${keyText}: ${valText};`);
              }
            }
          }
          for (const el of decl.name.elements) {
            if (ts.isIdentifier(el.name)) {
              const partKey = el.propertyName ? el.propertyName.getText(sf) : el.name.text;
              bindings.push({ partKey, exportName: el.name.text });
            }
          }
        }
      }
    } else if (ts.isExportDeclaration(stmt) && stmt.isTypeOnly) {
      typeExports.push(stmt.getText(sf).trim());
    }
  }

  if (!primitiveIdent || !importMap.has(primitiveIdent) || bindings.length === 0) {
    throw new Error(`Could not derive typed createParts declaration for ${relPath}`);
  }

  const primImport = importMap.get(primitiveIdent);
  const primSpec =
    primImport.imported === primitiveIdent
      ? primitiveIdent
      : `${primImport.imported} as ${primitiveIdent}`;

  const lines = [
    `import type { ${primSpec} } from ${JSON.stringify(primImport.mod)};`,
    'import type { Parts } from "@ui-sdk/svelte/primitive";',
    `type FluentParts = Parts<typeof ${primitiveIdent}, {\n${tagMembers.join("\n")}\n}>;`,
  ];

  for (const { partKey, exportName } of bindings) {
    lines.push(`export declare const ${exportName}: FluentParts[${JSON.stringify(partKey)}];`);
  }

  for (const exp of typeExports) {
    lines.push(exp);
  }

  return `${lines.join("\n")}\n`;
}

async function main() {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  const files = walk(srcDir);
  const builtSvelteChecks = [];

  await Promise.all(
    files.map(async (fullPath) => {
      const relPath = path.relative(srcDir, fullPath).replaceAll("\\", "/");
      if (isExcluded(relPath)) return;

      const source = fs.readFileSync(fullPath, "utf8");
      const outBase = path.join(distDir, relPath);
      fs.mkdirSync(path.dirname(outBase), { recursive: true });

      if (relPath.endsWith(".svelte")) {
        const expectedValueImports = extractValueImportSpecifiers(source);
        const processed = await preprocess(
          source,
          {
            script({ content, attributes }) {
              if (attributes.lang !== "ts") return { code: content };
              const out = ts.transpileModule(content, {
                compilerOptions: {
                  module: ts.ModuleKind.ESNext,
                  target: ts.ScriptTarget.ESNext,
                  verbatimModuleSyntax: true,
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
        builtSvelteChecks.push({ relPath, outBase, cleanedCode, expectedValueImports });
      } else if (relPath.endsWith(".ts")) {
        const transpiled = ts.transpileModule(source, {
          compilerOptions: {
            module: ts.ModuleKind.ESNext,
            target: ts.ScriptTarget.ESNext,
            verbatimModuleSyntax: true,
          },
        });
        const jsOut = outBase.replace(/\.ts$/, ".js");
        const dtsOut = outBase.replace(/\.ts$/, ".d.ts");
        fs.writeFileSync(jsOut, transpiled.outputText);
        fs.writeFileSync(dtsOut, buildTsDeclaration(source, relPath));
      }
    }),
  );

  // Post-build verification 1: every built .svelte file retains value imports & compiles for client and SSR
  const buildErrors = [];
  for (const item of builtSvelteChecks) {
    const actualImports = extractValueImportSpecifiers(item.cleanedCode);
    for (const expected of item.expectedValueImports) {
      if (!actualImports.has(expected)) {
        buildErrors.push(
          `dist/${item.relPath}: value import "${expected}" was stripped during build.`,
        );
      }
    }
    try {
      compile(item.cleanedCode, { generate: "client", filename: item.outBase });
    } catch (err) {
      buildErrors.push(`dist/${item.relPath}: svelte/compiler (client) failed: ${String(err)}`);
    }
    try {
      compile(item.cleanedCode, { generate: "server", filename: item.outBase });
    } catch (err) {
      buildErrors.push(`dist/${item.relPath}: svelte/compiler (server) failed: ${String(err)}`);
    }
  }

  // Post-build verification 2: every re-exported type in dist/*/index.d.ts exists in target .svelte.d.ts
  // and no dist .d.ts file erases component props to Record<string, unknown>
  const allDtsFiles = [];
  for (const fullPath of walk(distDir)) {
    if (fullPath.endsWith(".d.ts")) {
      allDtsFiles.push(fullPath);
      const dts = fs.readFileSync(fullPath, "utf8");
      if (dts.includes("Component<Record<string, unknown>>")) {
        buildErrors.push(
          `${path.relative(pkgRoot, fullPath)}: erased component props to Component<Record<string, unknown>>`,
        );
      }
    }
    if (!fullPath.endsWith("/index.d.ts")) continue;
    const dts = fs.readFileSync(fullPath, "utf8");
    for (const m of dts.matchAll(
      /export\s+type\s*\{([^}]+)\}\s*from\s*["'](\.\/[^"']+\.svelte)["']/g,
    )) {
      const names = m[1]
        .split(",")
        .map((s) =>
          s
            .trim()
            .split(/\s+as\s+/)[0]
            ?.trim(),
        )
        .filter(Boolean);
      const targetDtsPath = path.resolve(path.dirname(fullPath), `${m[2]}.d.ts`);
      if (!fs.existsSync(targetDtsPath)) {
        buildErrors.push(`${path.relative(pkgRoot, fullPath)}: missing ${m[2]}.d.ts`);
        continue;
      }
      const targetDts = fs.readFileSync(targetDtsPath, "utf8");
      for (const name of names) {
        const declRe = new RegExp(`\\bexport\\s+(?:type|interface)\\s+${name}\\b`);
        if (!declRe.test(targetDts)) {
          buildErrors.push(
            `${path.relative(pkgRoot, fullPath)}: re-exported type "${name}" not found in ${m[2]}.d.ts`,
          );
        }
      }
    }
  }

  // Post-build verification 3: typecheck all emitted dist/**/*.d.ts files directly
  if (allDtsFiles.length > 0) {
    const program = ts.createProgram(allDtsFiles, {
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ESNext,
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      allowArbitraryExtensions: true,
    });
    const diagnostics = ts.getPreEmitDiagnostics(program);
    for (const diag of diagnostics) {
      const file = diag.file ? path.relative(pkgRoot, diag.file.fileName) : "unknown";
      const msg = ts.flattenDiagnosticMessageText(diag.messageText, "\n");
      buildErrors.push(`${file}: ${msg}`);
    }
  }

  // Post-build verification 4: every package.json export target exists in dist/
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf8"));
  for (const [subpath, conds] of Object.entries(pkg.exports ?? {})) {
    for (const [cond, target] of Object.entries(conds)) {
      const resolved = path.join(pkgRoot, target);
      if (!fs.existsSync(resolved)) {
        buildErrors.push(`Missing export target: ${subpath} (${cond}) -> ${target}`);
      }
    }
  }

  if (buildErrors.length > 0) {
    console.error("Svelte dist build verification failed:\n" + buildErrors.join("\n"));
    process.exit(1);
  }

  // Run svelte-check to ensure full type safety during build
  execFileSync("pnpm", ["exec", "svelte-check", "--tsconfig", "./tsconfig.json"], {
    cwd: pkgRoot,
    stdio: "inherit",
  });
}

await main();
