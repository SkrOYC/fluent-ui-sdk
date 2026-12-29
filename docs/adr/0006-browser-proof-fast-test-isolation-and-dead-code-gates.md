# ADR 0006: Browser Proof, Shared Test Isolation, and Dead-Code Gates

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

Following the structural-trust audit across all 11 workspace packages:

1. **Test execution speed & duplication:** Seven packages duplicated `test/dom.ts` and ran Vitest with `isolate: true`, causing cold uncached runs to exceed 3 minutes and triggering a Turbo cache warning on `@fluent-ui-sdk/styles`.
2. **Real-browser & RTL CSS proof:** jsdom cannot evaluate CSS cascade `@layer` precedence, custom-property token resolution across Light/Dark/High-Contrast themes, or physical-vs-logical RTL border flipping (`dir="rtl"`). Physical directional CSS properties remained in component stylesheets.
3. **Dead code & contract drift:** Unused exports/dependencies and stale `[data-fluent]` selectors could accumulate without a workspace-wide dead-code gate, and `manifest.json` `variants` mixed arrays and objects while upstream `@fluentui/react-components` export alignment was unchecked.

## Decision

1. **Shared `@fluent-ui-sdk/test-utils` & `isolate: false`:** Consolidate DOM assertion helpers (`dom.ts`), shared `@ui-sdk/core` announcer cleanup, and deterministic jsdom `ResizeObserver` setup (`setup.ts`) into a private workspace package (`packages/test-utils`), make Angular's `TestBed` initialization idempotent, and enable `isolate: false` across Vitest configs (with `packages/styles/turbo.json` setting `"outputs": []` and tracking `../parity-spec/manifest.json` as a test input).
2. **RTL-safe logical CSS + headless Chromium browser proof:** Replace physical directional CSS properties (margins, padding, borders, corner radii, and `left`/`right` offsets) with logical equivalents (`*-inline-start`, `*-inline-end`, `inset-inline*`, `border-start-*-radius`), ban physical directional properties and dead `[data-fluent]` selectors in `verify-styles.mjs`, and run `pnpm run test:browser` (`tools/cli/src/test-browser.mjs` via `playwright-core`) in `pnpm run verify`.
3. **Dead-code, boundary-test, and guardrail-integrity gates:** Enforce `knip` (`pnpm run lint:deadcode`), negative unit tests for `check-boundaries.mjs` (`tools/cli/src/check-boundaries.test.mjs`), normalized `manifest.json` `variants` + upstream `@ui-sdk` export verification in `check-parity.mjs`, and the guardrail & eval-schema integrity check (`pnpm run eval:check`) inside `pnpm run verify`.

### Scoped Exceptions

- **`knip.json` (`ignoreIssues` and `ignoreDependencies`):** `duplicates` is enabled globally in `knip.json`, with `ignoreIssues` scoped strictly to `packages/*/src/{carousel,toolbar}/index.{ts,tsx}` where intentional Fluent alias exports (`CarouselTrigger`/`CarouselButton`, `ToolbarGroup` aliases) are re-exported alongside primary names. `@fluent-ui-sdk/styles` (CSS-only import surface), `@solidjs/compiler` (consumed by Solid build pipeline), and `@ui-sdk/core` (root devDependency bridged via framework packages) are explicitly listed in `ignoreDependencies`.
- **`packages/web/package.json` (`"sideEffects": true`):** Unlike the other 9 publishable packages (`"sideEffects": false` or `["./src/**/*.css"]`), `@fluent-ui-sdk/web` performs custom-element registration (`customElements.define`) on import and must remain marked `"sideEffects": true` so bundlers do not tree-shake element registration.

## Consequences

- Uncached full workspace test runs complete ~3x faster while preserving strict test cleanup and zero cross-test pollution.
- Every `pnpm run verify` proves real Chromium token/layer/RTL rendering, zero dead code/dependencies, boundary-rule soundness, consumer pack contracts, and guardrail integrity alongside the existing build, typecheck, lint, format, parity, and Vitest gates.
