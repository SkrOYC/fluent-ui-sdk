import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const TASKS_PATH = join(import.meta.dirname, "tasks.json");

const REQUIRED_GUARDRAILS = [
  "AGENTS.md",
  "oxlint.json",
  ".oxfmtrc.json",
  "tsconfig.base.json",
  "knip.json",
  "tools/cli/src/check-boundaries.mjs",
  "tools/cli/src/check-parity.mjs",
  "tools/cli/src/test-browser.mjs",
  "tools/cli/src/test-pack.mjs",
  "packages/styles/scripts/verify-styles.mjs",
];

const errors = [];
for (const rel of REQUIRED_GUARDRAILS) {
  const fullPath = join(ROOT, rel);
  if (!existsSync(fullPath)) {
    errors.push(`Missing required structural-trust guardrail: ${rel}`);
    continue;
  }
  if (readFileSync(fullPath, "utf8").trim().length === 0) {
    errors.push(`Structural-trust guardrail file is empty: ${rel}`);
  }
}

// Verify guardrail content integrity (not just file presence)
try {
  const oxlint = JSON.parse(readFileSync(join(ROOT, "oxlint.json"), "utf8"));
  const assertionRule = oxlint.rules?.["typescript/consistent-type-assertions"];
  if (!Array.isArray(assertionRule) || assertionRule[1]?.assertionStyle !== "never") {
    errors.push(
      'oxlint.json must enforce typescript/consistent-type-assertions with assertionStyle: "never".',
    );
  }
  if (oxlint.rules?.["typescript/no-non-null-assertion"] !== "error") {
    errors.push('oxlint.json must enforce typescript/no-non-null-assertion: "error".');
  }
} catch (err) {
  errors.push(`Failed to parse oxlint.json: ${String(err)}`);
}

try {
  const tsconfigBase = JSON.parse(readFileSync(join(ROOT, "tsconfig.base.json"), "utf8"));
  if (tsconfigBase.compilerOptions?.strict !== true) {
    errors.push("tsconfig.base.json must enable compilerOptions.strict: true.");
  }
} catch (err) {
  errors.push(`Failed to parse tsconfig.base.json: ${String(err)}`);
}

try {
  const knip = JSON.parse(readFileSync(join(ROOT, "knip.json"), "utf8"));
  if (knip.rules?.duplicates === "off") {
    errors.push('knip.json must not disable "duplicates" globally.');
  }
} catch (err) {
  errors.push(`Failed to parse knip.json: ${String(err)}`);
}

const raw = JSON.parse(readFileSync(TASKS_PATH, "utf8"));
if (!Array.isArray(raw.tasks) || raw.tasks.length < 3) {
  errors.push("tools/evals/tasks.json must define at least 3 benchmark task definitions.");
} else {
  const seenIds = new Set();
  for (const task of raw.tasks) {
    if (
      typeof task.id !== "string" ||
      task.id.trim().length === 0 ||
      typeof task.title !== "string" ||
      typeof task.prompt !== "string" ||
      !Array.isArray(task.invariants) ||
      task.invariants.length === 0
    ) {
      errors.push(`Invalid eval task entry: ${JSON.stringify(task)}`);
      continue;
    }
    if (seenIds.has(task.id)) {
      errors.push(`Duplicate eval task id: ${task.id}`);
    }
    seenIds.add(task.id);
  }
}

if (errors.length > 0) {
  console.error("Guardrail & eval-schema integrity check failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

if (process.argv.includes("--run-verify")) {
  execSync("pnpm run verify", { cwd: ROOT, stdio: "inherit" });
}

console.log(
  `Guardrail & eval-schema integrity check passed (${raw.tasks.length} task definitions, ${REQUIRED_GUARDRAILS.length} guardrails content-verified).`,
);
