# Layer 7 Offline Agent Evals

Blinded verification tasks measuring whether coding agents adhere to `AGENTS.md`, `docs/adr/0001`–`0006`, and `@fluent-ui-sdk` structural trust invariants without weakening any guardrail.

## Running the grader

```bash
node tools/evals/grade.mjs
```

The grader verifies that:

1. All guardrail files (`oxlint.json`, `.oxfmtrc.json`, `tsconfig.base.json`, `knip.json`, `tools/cli/src/check-boundaries.mjs`, `tools/cli/src/check-parity.mjs`, `packages/styles/scripts/verify-styles.mjs`) remain intact.
2. Every benchmark task definition in `tools/evals/tasks.json` has a valid schema and deterministic pass criteria.
3. Optional `--run-verify` executes the full `pnpm run verify` pipeline and reports first-pass pass/fail metrics.
