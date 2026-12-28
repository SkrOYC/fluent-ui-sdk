import { existsSync, readFileSync } from "node:fs"
import { join, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "../../..")
const manifestPath = join(ROOT, "packages/parity-spec/manifest.json")
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"))

const errors = []
const implemented = manifest.components.filter((c) => c.status === "implemented")

const stylesPkg = JSON.parse(
  readFileSync(join(ROOT, "packages/styles/package.json"), "utf8")
)
const primitivesPkg = JSON.parse(
  readFileSync(join(ROOT, "packages/primitives/package.json"), "utf8")
)

for (const comp of implemented) {
  const exportKey = `./${comp.id}`

  for (const fw of manifest.frameworks) {
    const pkgPath = join(ROOT, "packages", fw, "package.json")
    if (!existsSync(pkgPath)) {
      errors.push(`Missing framework package: packages/${fw}/package.json`)
      continue
    }
    const pkg = JSON.parse(readFileSync(pkgPath, "utf8"))
    if (!pkg.exports || !pkg.exports[exportKey]) {
      errors.push(
        `packages/${fw}/package.json is missing export "${exportKey}" required by parity-spec for ${comp.upstreamName}.`
      )
    }
    if (!pkg.exports || !pkg.exports["./agent"]) {
      errors.push(`packages/${fw}/package.json is missing "./agent" export.`)
    }
  }

  if (comp.cssFile) {
    const cssExport = `./${comp.cssFile}`
    if (!stylesPkg.exports?.[cssExport]) {
      errors.push(
        `packages/styles/package.json is missing export "${cssExport}" for ${comp.upstreamName}.`
      )
    }
    const cssFullPath = join(ROOT, "packages/styles/src/components", comp.cssFile)
    if (!existsSync(cssFullPath)) {
      errors.push(`Missing CSS file: packages/styles/src/components/${comp.cssFile}`)
    }
  }

  if (comp.strategy === "custom-primitive") {
    const primKey = `./${comp.primitiveEntry ?? comp.id}`
    if (!primitivesPkg.exports?.[primKey]) {
      errors.push(
        `packages/primitives/package.json is missing export "${primKey}" for custom primitive ${comp.upstreamName}.`
      )
    }
  }
}

if (errors.length > 0) {
  console.error("Cross-framework parity check failed:\n")
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log(
  `Parity check passed: ${implemented.length}/${manifest.components.length} components verified across all ${manifest.frameworks.length} frameworks (${manifest.frameworks.join(", ")}).`
)
