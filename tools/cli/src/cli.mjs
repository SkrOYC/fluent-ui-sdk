import { execSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "../../..")
const [command, arg] = process.argv.slice(2)

function run(cmd) {
  console.log(`\n$ ${cmd}`)
  const start = Date.now()
  execSync(cmd, { cwd: ROOT, stdio: "inherit" })
  return Date.now() - start
}

function getGitSha() {
  try {
    return execSync("git rev-parse --short HEAD", { cwd: ROOT, encoding: "utf8" }).trim()
  } catch {
    return "unknown"
  }
}

if (command === "verify") {
  run("pnpm run build")
  run("pnpm run typecheck")
  run("pnpm run lint")
  run("pnpm run parity")
  run("pnpm run test")
  console.log("\nAll verification gates passed.")
  process.exit(0)
}

if (command === "prove") {
  if (!arg) {
    console.error("Usage: pnpm run prove <component-id>")
    process.exit(1)
  }
  const manifest = JSON.parse(
    readFileSync(join(ROOT, "packages/parity-spec/manifest.json"), "utf8")
  )
  const comp = manifest.components.find((c) => c.id === arg)
  if (!comp) {
    console.error(`Unknown component "${arg}" in packages/parity-spec/manifest.json`)
    process.exit(1)
  }

  const gates = [
    { label: "build", cmd: "pnpm run build" },
    { label: "typecheck (tsc + svelte-check + vue-tsc + ngc)", cmd: "pnpm run typecheck" },
    { label: "lint (oxlint + architectural boundaries)", cmd: "pnpm run lint" },
    { label: "parity (manifest + 6-framework entry points)", cmd: "pnpm run parity" },
    { label: "test (tokens, styles, primitives + fast-check/SSR, 6 framework suites)", cmd: "pnpm run test" },
  ]

  const gateResults = []
  for (const gate of gates) {
    const durationMs = run(gate.cmd)
    gateResults.push({ ...gate, durationMs })
  }

  const primitiveTestPath = `packages/primitives/src/${comp.id}/index.test.ts`
  const hasPrimitiveTest = existsSync(join(ROOT, primitiveTestPath))

  const outDir = join(ROOT, "proof-artifacts")
  mkdirSync(outDir, { recursive: true })
  const outPath = join(outDir, `${comp.id}.md`)
  const report = [
    `# Proof Artifact: ${comp.upstreamName} (\`${comp.id}\`)`,
    "",
    `- **Git commit:** \`${getGitSha()}\``,
    `- **Upstream reference:** \`${manifest.upstreamPackage}@${manifest.upstreamVersion}\``,
    `- **Behavior layer:** \`@ui-sdk/*@${manifest.uiSdkVersion}\` (${comp.strategy})`,
    `- **Tier:** ${comp.tier}`,
    `- **Status:** ${comp.status}`,
    `- **Frameworks verified:** ${manifest.frameworks.map((f) => `\`@fluent-ui-sdk/${f}/${comp.id}\``).join(", ")}`,
    `- **Shared CSS:** \`@fluent-ui-sdk/styles/${comp.cssFile ?? "all.css"}\``,
    `- **Primitive test suite:** ${hasPrimitiveTest ? `\`${primitiveTestPath}\`` : "N/A (wrapped @ui-sdk component)"}`,
    `- **Generated at:** ${new Date().toISOString()}`,
    "",
    "## Verified Gates",
    "",
    "| Gate | Command | Result | Duration |",
    "| :--- | :--- | :--- | :--- |",
    ...gateResults.map(
      (g) => `| ${g.label} | \`${g.cmd}\` | PASS | ${(g.durationMs / 1000).toFixed(1)}s |`
    ),
    "",
  ].join("\n")
  writeFileSync(outPath, report, "utf8")
  console.log(`\nWrote proof artifact: ${outPath}`)
  process.exit(0)
}

console.error("Usage: node tools/cli/src/cli.mjs <verify|prove> [component-id]")
process.exit(1)
