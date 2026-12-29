# ADR-0002: Headless Behavior Separation on `@ui-sdk`

## Status

Accepted

## Context

Re-implementing ARIA roles, keyboard navigation, focus management, roving tabindex, timers, and agent actions independently across six UI frameworks creates inconsistent accessibility behavior and unmaintainable test matrices.

## Decision

1. Components provided natively by `@ui-sdk` are wrapped in framework adapters via per-component entry points (`@ui-sdk/<fw>/<component>`), never the root barrel and never `@ui-sdk/core/internal/*`.
2. Fluent UI v9 components not shipped by `@ui-sdk` (`badge`, `breadcrumb`, `data-grid`, `inline-drawer`, `message-bar`, `overflow`, `persona`, `spinner`) are authored once in `packages/primitives` using `definePrimitive` (with `agent: { actions }` and `@ui-sdk/core/testing` + `fast-check` property tests) and projected to all six frameworks via `createParts` (or Angular `usePrimitive` + `usePart`).
3. Framework adapters remain thin, zero-behavior wrappers that only bind props, slots, and Fluent `data-*` attributes.

## Consequences

- Accessibility, keyboard handling, focus management, SSR behavior, and `createAgent` / WebMCP contracts stay identical across all six frameworks.
- `tools/cli/src/check-boundaries.mjs` mechanically rejects hand-rolled ARIA roles, keyboard/focus handlers, timers/clocks, root barrel imports, and internal `@ui-sdk` imports in adapter packages.
