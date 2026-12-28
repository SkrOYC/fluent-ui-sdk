import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative, resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "../../..")
const PACKAGES_DIR = join(ROOT, "packages")
const ADAPTER_PACKAGES = new Set([
  "react",
  "svelte",
  "vue",
  "solid",
  "web",
  "angular",
])

const violations = []

function walk(dir) {
  const entries = []
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === ".turbo") {
      continue
    }
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) {
      entries.push(...walk(full))
    } else if (/\.(ts|tsx|js|mjs|svelte|vue)$/.test(name)) {
      entries.push(full)
    }
  }
  return entries
}

function addViolation(file, rule, message) {
  violations.push(`${relative(ROOT, file)} [${rule}]: ${message}`)
}

for (const pkgName of readdirSync(PACKAGES_DIR)) {
  const pkgDir = join(PACKAGES_DIR, pkgName)
  if (!statSync(pkgDir).isDirectory()) continue
  const srcDir = join(pkgDir, "src")
  try {
    if (!statSync(srcDir).isDirectory()) continue
  } catch {
    continue
  }

  const isAdapter = ADAPTER_PACKAGES.has(pkgName)

  for (const file of walk(srcDir)) {
    const isTest = /\.(test|spec)\.(ts|tsx|js)$/.test(file) || file.endsWith("TestFixture.svelte")
    const content = readFileSync(file, "utf8")

    if (/from\s+["'](?:\.\.\/){2,}packages\//.test(content)) {
      addViolation(
        file,
        "no-cross-package-relative-import",
        `Do not use relative imports across package boundaries. Import from the public package entry "@fluent-ui-sdk/<pkg>/<entry>".`
      )
    }

    if (/["']@ui-sdk\/core\/internal\//.test(content)) {
      addViolation(
        file,
        "no-ui-sdk-internal",
        `Never import "@ui-sdk/core/internal/*". Use public "@ui-sdk/core" or "@ui-sdk/<fw>/<component>" entries.`
      )
    }

    const barrelMatch = content.match(
      /from\s+["']@ui-sdk\/(react|svelte|vue|solid|angular)["']/
    )
    if (barrelMatch) {
      addViolation(
        file,
        "no-ui-sdk-root-barrel",
        `Do not import from "@ui-sdk/${barrelMatch[1]}" root. Import the per-component entry "@ui-sdk/${barrelMatch[1]}/<component>" or "@ui-sdk/${barrelMatch[1]}/primitive".`
      )
    }

    if (!isTest && /\/\/\s*(?:TODO|FIXME|HACK|temporary|wait for)\b/i.test(content)) {
      addViolation(
        file,
        "no-excuse-comments",
        `Remove excuse/workaround comments. Encode invariants in tests/lints or record architectural trade-offs in docs/adr/.`
      )
    }

    if (isAdapter && !isTest) {
      if (
        /role\s*=\s*["'](?:dialog|listbox|menu|tablist|switch|slider|radiogroup|toolbar|tree)["']/.test(
          content
        )
      ) {
        addViolation(
          file,
          "no-handrolled-aria-in-adapter",
          `Framework adapters must not hand-roll interactive ARIA roles. Use "@ui-sdk/${pkgName}/<component>" or define a primitive in "packages/primitives".`
        )
      }

      if (/\b(?:onKeyDown|onkeydown|tabIndex|tabindex)\b/.test(content)) {
        addViolation(
          file,
          "no-keyboard-logic-in-adapter",
          `Keyboard and focus handling belong in "@ui-sdk/*" or "packages/primitives", never in framework adapters.`
        )
      }

      if (file.endsWith(".svelte") && /<script[^>]*\bmodule\b[^>]*>[\s\S]*?\$state\b/.test(content)) {
        addViolation(
          file,
          "no-module-level-svelte-state",
          `Never declare $state in <script module>: it leaks across SSR requests. Use component state or setContext/getContext.`
        )
      }
    }
  }
}

if (violations.length > 0) {
  console.error("Boundary check failed:\n")
  for (const v of violations) {
    console.error(`  - ${v}`)
  }
  process.exit(1)
}

console.log("Boundary check passed (0 violations).")
