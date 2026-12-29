# ADR-0001: Single Token and CSS Layer Architecture

## Status

Accepted

## Context

Supporting Microsoft Fluent UI v9 (Fluent 2) visual parity across six frameworks (React, Svelte 5, Vue 3, Solid 2, Web Components, Angular) risks style drift, selector-specificity wars, and duplicated CSS-in-JS runtimes if each framework ships its own styling layer.

## Decision

All Fluent 2 design tokens (`webLightTheme`, `webDarkTheme`, `teamsHighContrastTheme`) are pre-emitted as static objects (`packages/tokens/src/generated-themes.ts`) so `@fluent-ui-sdk/tokens` has zero runtime dependency on `@fluentui/react-components`, and emitted as deterministically sorted CSS custom properties (`--*`) alongside `@ui-sdk` bridge tokens (`--ui-*`) scoped to `:root, :host, [data-fluent-theme="light"]`, `[data-fluent-theme="dark"]`, and `[data-fluent-theme="high-contrast"]`. All component styling lives exclusively in `packages/styles` inside `@layer fluent-tokens, fluent-base, fluent;` layered above `@ui-sdk/core/layer.css`, targeting `[data-slot]` and `data-*` state and variant attributes. Framework adapters must never emit inline styles.

## Consequences

- Every framework consumes the exact same CSS and token definitions with zero CSS-in-JS runtime overhead and zero runtime dependency on React/Fluent UI v9.
- Consumer overrides outside `@layer` win predictably without `!important`, and Shadow DOM hosts receive `:host` tokens automatically.
- `packages/styles/scripts/verify-styles.mjs` mechanically verifies all 42 component stylesheets against the 480 verified tokens (473 emitted Fluent tokens plus 7 `--fluent-z-*` base layer tokens), and `tools/cli/src/check-boundaries.mjs` rejects inline styles in adapter packages.
