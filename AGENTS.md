# AGENTS.md

1. Follow the `ui-sdk` skill if installed, and read `packages/<fw>/node_modules/@ui-sdk/<fw>/docs/llms.txt` plus `docs/components/<name>.md` before adding or editing components. For new primitives in `packages/primitives`, read `docs/core.md` and `docs/rendering.md`.
2. Run `pnpm run verify` after every change, and run `pnpm run prove <component-id>` before opening a component PR.
3. Never weaken a lint, format, typecheck, dead-code, browser-proof, or boundary rule (`oxlint.json`, `.oxfmtrc.json`, `knip.json`, `tsconfig.base.json`, `packages/*/tsconfig.typecheck.json`, `tools/cli/src/check-boundaries.mjs`, `tools/cli/src/check-parity.mjs`, `tools/cli/src/test-browser.mjs`, `packages/styles/scripts/verify-styles.mjs`) to make a change pass. When a new failure mode occurs, encode a deterministic rule with a teaching error message before moving on.
4. Record architectural trade-offs and scoped exceptions in `docs/adr/` using one ADR per decision (and update `docs/adr/README.md`).
