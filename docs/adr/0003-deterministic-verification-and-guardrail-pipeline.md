# ADR-0003: Deterministic Verification and Guardrail Pipeline

## Status

Accepted

## Context

Scaling a 42-component, 6-framework library (252+ component implementations) cannot rely on manual code review alone to catch cross-framework parity drift, architectural boundary violations, formatting noise, or regressions.

## Decision

All mechanical invariants are encoded into a single deterministic verification pipeline (`pnpm run verify` via `tools/cli/src/cli.mjs`) and enforced in GitHub Actions CI (`.github/workflows/ci.yml` with path-filtered triggers):

1. `pnpm run build` — full 10-package build via Turbo.
2. `pnpm run typecheck` — full-matrix typecheck (`tsc`, `svelte-check`, `vue-tsc`, `ngc`) covering both `src` and `test`.
3. `pnpm run lint` — `oxlint --config oxlint.json --type-aware --deny-warnings packages tools` plus `tools/cli/src/check-boundaries.mjs`.
4. `pnpm run format:check` — `oxfmt --check packages tools types` (configured via `.oxfmtrc.json`).
5. `pnpm run parity` — `tools/cli/src/check-parity.mjs` validating `packages/parity-spec/manifest.json` against all 6 framework entry points and per-component test files.
6. `pnpm run test` — full 10-package test suite (including `globalThis.__UI_SDK_STRICT__ = true` enforcement in every `@ui-sdk` test file).

Component PRs additionally run `pnpm run prove <component-id>` to generate structured Markdown and JSON proof artifacts.

## Consequences

- Regressions, missing framework exports, unformatted files, or lint warnings fail deterministically before merge.
- CI runs only when relevant source, tooling, type, or configuration paths change.
- Any newly discovered failure mode is encoded into the automated guardrails with a teaching error message rather than relying on tribal knowledge.
