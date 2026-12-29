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
  "packages/styles/scripts/verify-styles.mjs",
];

const errors = [];
for (const rel of REQUIRED_GUARDRAILS) {
  if (!existsSync(join(ROOT, rel))) {
    errors.push(`Missing required structural-trust guardrail: ${rel}`);
  }
}

const raw = JSON.parse(readFileSync(TASKS_PATH, "utf8"));
if (!Array.isArray(raw.tasks) || raw.tasks.length < 3) {
  errors.push("tools/evals/tasks.json must define at least 3 blinded benchmark tasks.");
} else {
  for (const task of raw.tasks) {
    if (
      typeof task.id !== "string" ||
      typeof task.title !== "string" ||
      typeof task.prompt !== "string" ||
      !Array.isArray(task.invariants) ||
      task.invariants.length === 0
    ) {
      errors.push(`Invalid eval task entry: ${JSON.stringify(task)}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Agent eval harness check failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

if (process.argv.includes("--run-verify")) {
  execSync("pnpm run verify", { cwd: ROOT, stdio: "inherit" });
}

console.log(
  `Layer 7 agent-eval harness valid (${raw.tasks.length} tasks, ${REQUIRED_GUARDRAILS.length} guardrails verified).`,
);
