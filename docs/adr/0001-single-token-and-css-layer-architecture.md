# ADR-0001: Single Token and CSS Layer Architecture

## Status

Accepted

## Context

Supporting Microsoft Fluent UI v9 (Fluent 2) visual parity across six frameworks (React, Svelte 5, Vue 3, Solid 2, Web Components, Angular) risks style drift, selector-specificity wars, and duplicated CSS-in-JS runtimes if each framework ships its own styling layer.

## Decision

All Fluent 2 design tokens (`webLightTheme`, `webDarkTheme`, `teamsHighContrastTheme`) are emitted once from `packages/tokens` as CSS custom properties (`--*`) alongside `@ui-sdk` bridge tokens (`--ui-*`). All component styling lives exclusively in `packages/styles` inside `@layer fluent-base` (base reset and typography) and `@layer fluent` (component rules) layered above `@ui-sdk/core/layer.css`, targeting `[data-slot]` and `data-*` state and variant attributes. Framework adapters must never emit inline styles.

## Consequences

- Every framework consumes the exact same CSS and token definitions with zero CSS-in-JS runtime overhead.
- Consumer overrides outside `@layer` win predictably without `!important`.
- `packages/styles/scripts/verify-styles.mjs` mechanically verifies all 42 component stylesheets against the 473 emitted Fluent tokens, and `tools/cli/src/check-boundaries.mjs` rejects inline styles in adapter packages.
