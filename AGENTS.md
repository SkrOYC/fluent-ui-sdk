# AGENTS.md

Before building or editing any component:

1. Follow the `ui-sdk` skill if installed, and read `packages/<fw>/node_modules/@ui-sdk/<fw>/docs/llms.txt` plus the target component page (`docs/components/<name>.md`). When writing a new primitive in `packages/primitives`, search `docs/core.md` by heading and read `docs/rendering.md` for each framework.
2. Run `pnpm run verify` after every change. Every PR must attach or pass `pnpm run prove <component-id>`.
3. Never weaken a lint, typecheck, or boundary rule to make a change pass. If an agent makes a mistake once, add a deterministic rule to `tools/cli/src/check-boundaries.mjs` or `oxlint.json` with a teaching error message before moving to the next component.
4. Keep styling exclusively in `packages/styles` targeting `[data-slot="..."]` and `data-*` attributes, using Fluent 2 tokens from `packages/tokens`.
5. Keep framework adapters (`packages/{react,svelte,vue,solid,web,angular}`) thin: zero keyboard, focus, or ARIA re-implementation.
