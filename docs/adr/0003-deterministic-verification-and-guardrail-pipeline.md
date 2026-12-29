# ADR-0003: Deterministic Verification and Guardrail Pipeline

## Status

Accepted

## Context

Scaling a 42-component, 6-framework library (252+ component implementations) cannot rely on manual code review alone to catch cross-framework parity drift, architectural boundary violations, formatting noise, or regressions.

## Decision

All mechanical invariants are encoded into a single deterministic verification pipeline (`pnpm run verify` via `tools/cli/src/cli.mjs`) and enforced in GitHub Actions CI (`.github/workflows/ci.yml` with SHA-pinned actions, `timeout-minutes`, Playwright Chromium caching, and path-filtered triggers including `docs/**`, `AGENTS.md`, and `README.md`):

1. `pnpm run build` — full 11-package workspace build via Turbo (including Angular Ivy partial compilation, Solid DOM JS compilation, Svelte `.d.ts` + server compile verification, and static token CSS emission).
2. `pnpm run typecheck` — full-matrix typecheck (`tsc`, `svelte-check`, `vue-tsc`, `ngc`) covering both `src` and `test`.
3. `pnpm run lint` — `oxlint --config oxlint.json --type-aware --deny-warnings packages tools`, AST-backed `tools/cli/src/check-boundaries.mjs` + unit tests, and `knip` dead-code checks.
4. `pnpm run format:check` — `oxfmt --check` across `packages`, `tools`, `types`, `docs`, `AGENTS.md`, `README.md`, and root config files (configured via `.oxfmtrc.json`).
5. `pnpm run parity` — `tools/cli/src/check-parity.mjs` validating `packages/parity-spec/manifest.json` via `parseParityManifest`, verifying built `dist/` exports, publish metadata, all 6 framework entry points, and per-component test files.
6. `pnpm run test` — full 11-package test suite (including `globalThis.__UI_SDK_STRICT__ = true` enforcement in every `@ui-sdk` test file).
7. `pnpm run test:pack` — isolated `pnpm pack` consumer smoke test verifying `@fluent-ui-sdk/tokens` package exports without workspace hoisting, Angular Ivy partial declarations, Solid compiled JS, and Svelte `.d.ts` bindings.
8. `pnpm run test:browser` — headless Chromium proof via `playwright-core`.
9. `pnpm run eval:check` — guardrail content-integrity and eval-schema validation via `tools/evals/grade.mjs`.

Component PRs additionally run `pnpm run prove <component-id>` to generate structured Markdown and JSON proof artifacts.

## Consequences

- Regressions, missing framework exports, unformatted files, consumer packaging errors, or lint warnings fail deterministically before merge.
- CI runs on all relevant source, tooling, documentation, type, or configuration paths with SHA-pinned actions.
- Any newly discovered failure mode is encoded into the automated guardrails with a teaching error message rather than relying on tribal knowledge.
