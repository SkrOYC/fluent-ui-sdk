# fluent-ui-sdk

Microsoft Fluent UI (Fluent 2 / v9) parity component library built on [`@ui-sdk`](https://ui-sdk.dev) for **React**, **Svelte 5**, **Vue 3**, **Solid 2**, **Web Components**, and **Angular**.

## Architecture

- **`packages/tokens`** — Upstream Fluent 2 design tokens (`webLightTheme`, `webDarkTheme`, `teamsHighContrastTheme`) emitted as layered CSS custom properties (`--*`) plus `@ui-sdk` bridge tokens (`--ui-*`).
- **`packages/styles`** — Single framework-agnostic CSS layer stack (`@layer fluent-base` and `@layer fluent` above `@ui-sdk/core/layer.css`) styling every component via `[data-slot]` and `data-*` state/variant attributes.
- **`packages/primitives`** — Custom `@ui-sdk/core` primitives written once with `definePrimitive` for Fluent UI v9 components not shipped natively by `@ui-sdk` (e.g., `MessageBar`, `DataGrid`, `Breadcrumb`, `Persona`).
- **`packages/{react,svelte,vue,solid,web,angular}`** — Thin, per-component entry-point adapters with native framework state bindings and `createAgent` / WebMCP support.
- **`packages/parity-spec`** — Machine-readable parity manifest tracking upstream `@fluentui/react-components` v9 components across all 6 frameworks.
- **`tools/cli`** — Deterministic verification (`pnpm run verify`), cross-framework parity checks (`pnpm run parity`), architectural boundary lints (`pnpm run lint:boundaries`), and PR proof-artifact generation (`pnpm run prove <component>`).

## Commands

```bash
pnpm install
pnpm run verify
pnpm run prove button
```
