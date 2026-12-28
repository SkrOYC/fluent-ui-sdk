import { execSync } from "node:child_process"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "../../..")
const [command, arg] = process.argv.slice(2)

function run(cmd) {
  console.log(`\n$ ${cmd}`)
  execSync(cmd, { cwd: ROOT, stdio: "inherit" })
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

  run("pnpm run build")
  run("pnpm run typecheck")
  run("pnpm run lint")
  run("pnpm run parity")
  run("pnpm run test")

  const outDir = join(ROOT, "proof-artifacts")
  mkdirSync(outDir, { recursive: true })
  const outPath = join(outDir, `${comp.id}.md`)
  const report = [
    `# Proof Artifact: ${comp.upstreamName} (\`${comp.id}\`)`,
    "",
    `- **Upstream reference:** \`${manifest.upstreamPackage}@${manifest.upstreamVersion}\``,
    `- **Behavior layer:** \`@ui-sdk/*@${manifest.uiSdkVersion}\` (${comp.strategy})`,
    `- **Tier:** ${comp.tier}`,
    `- **Status:** ${comp.status}`,
    `- **Frameworks verified:** ${manifest.frameworks.map((f) => `\`@fluent-ui-sdk/${f}/${comp.id}\``).join(", ")}`,
    `- **Shared CSS:** \`@fluent-ui-sdk/styles/${comp.cssFile ?? "all.css"}\``,
    `- **Gates passed:** build, typecheck (tsc + svelte-check + vue-tsc + ngc), oxlint, architectural boundary checks, cross-framework parity check, unit/primitive/agent/differential tests`,
    `- **Generated at:** ${new Date().toISOString()}`,
    "",
  ].join("\n")
  writeFileSync(outPath, report, "utf8")
  console.log(`\nWrote proof artifact: ${outPath}`)
  process.exit(0)
}

console.error("Usage: node tools/cli/src/cli.mjs <verify|prove> [component-id]")
process.exit(1)
