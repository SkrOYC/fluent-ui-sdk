# ADR-0001: Structural Trust & Multi-Framework Fluent UI v9 Parity on `@ui-sdk`

## Status

Accepted

## Context

Achieving full parity with Microsoft's upstream Fluent UI v9 (`@fluentui/react-components`) across all six `@ui-sdk` frameworks (React, Svelte, Vue, Solid, Web Components, Angular) is a multi-day effort where manual line-by-line review of six parallel implementations does not scale.

## Decision

1. **Single Token & CSS Source of Truth:** All Fluent 2 tokens (Light, Dark, High Contrast) are emitted from `packages/tokens`, and all component styles live in `packages/styles` inside `@layer fluent-base` (base reset/typography) and `@layer fluent` (component rules) above `@ui-sdk/core/layer.css`, targeting `[data-slot]` and `data-*` state/variant attributes.
2. **Headless Behavior Separation:** Components shipped by `@ui-sdk` are wrapped via per-component entry points (`@ui-sdk/<fw>/<component>`). Components unique to Fluent UI v9 are authored once in `packages/primitives` using `definePrimitive` (with `agent: { actions }` and `@ui-sdk/core/testing` + `fast-check` tests) and projected to all six frameworks via `createParts` / Angular `usePrimitive`+`usePart`.
3. **Deterministic Guardrails Before Scaling:** Package boundaries, zero-behavior adapters, cross-framework API parity (`packages/parity-spec/manifest.json`), full-matrix typechecking (`tsc`, `svelte-check`, `vue-tsc`, `ngc`), and `pnpm run verify` / `pnpm run prove <component>` run locally and in CI on every PR.
4. **Strict TypeScript Hygiene:** `tsconfig.base.json` enables `exactOptionalPropertyTypes: true` across all packages except `@fluent-ui-sdk/svelte`, which formally overrides it to `false` because Svelte 5's `svelte2tsx` emits `T | undefined` for `bind:*` (`$bindable()`) and optional `{children}` snippets, conflicting with upstream `@ui-sdk/svelte` component declarations (`value?: string[]`, `children?: Snippet<...>`) that do not include `| undefined`.
