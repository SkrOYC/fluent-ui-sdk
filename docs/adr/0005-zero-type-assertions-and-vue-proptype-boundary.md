# ADR-0005: Zero Type Assertions and AST-Guarded Vue `PropType` Boundary

## Status

Accepted

## Context

Type assertions (`as T`) and non-null assertions (`!`) bypass the TypeScript type checker and hide real runtime mismatches (for example, JSON manifests whose runtime shape drifts from hand-written interfaces, or test DOM queries assuming an element type without checking it).

## Decision

1. `oxlint.json` enforces `typescript/consistent-type-assertions: ["error", { "assertionStyle": "never" }]`, `typescript/no-non-null-assertion: "error"`, `typescript/no-unsafe-type-assertion: "error"`, and `typescript/no-unnecessary-type-assertion: "error"` across both production and test files.
2. External/JSON boundaries validate data at runtime (e.g., `parseParityManifest(raw: unknown): ParityManifest` in `packages/parity-spec/src/index.ts`, reused directly by `tools/cli/src/check-parity.mjs`).
3. Test DOM narrowing uses shared runtime `instanceof` helpers (`asInstance`, `asInstances`, `must` in `packages/test-utils/src/dom.ts`) rather than `as HTMLElement` casts.
4. The sole scoped exception is `packages/vue/src/*/index.ts`, where Vue 3's runtime `defineComponent({ props: { ... } })` API requires `String as PropType<T>` to attach TypeScript union types to runtime constructors. `oxlint.json` relaxes `assertionStyle` to `"as"` only for `packages/vue/src/*/index.ts`, and `tools/cli/src/check-boundaries.mjs` (`vue-proptype-only-assertion`) parses those files with the TypeScript compiler AST (`ts.createSourceFile` + `ts.isAsExpression`) to permit only `<RuntimeConstructor> as PropType<T>` (or constructor arrays like `[String, Number] as PropType<...>`) and `as const`.

## Consequences

- Zero avoidable `as` casts, zero non-null assertions, zero explicit `any`, and zero lint/TS suppressions exist across `packages/` and `tools/`.
- Vue's `PropType<T>` idiom remains ergonomic while arbitrary casts (including object, tuple, or non-constructor `PropType` casts) are mechanically impossible to smuggle through the Vue override.
