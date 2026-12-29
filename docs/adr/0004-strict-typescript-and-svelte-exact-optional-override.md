# ADR-0004: Strict Test-Inclusive TypeScript and Svelte `exactOptionalPropertyTypes` Override

## Status

Accepted

## Context

Default TypeScript configurations leave significant unsoundness gaps (unchecked index access, implicit returns, dot-access on index signatures, non-erasable syntax) and commonly exclude test files from typechecking, allowing broken test assertions and stale mocks to accumulate undetected.

## Decision

1. `tsconfig.base.json` enables `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `isolatedModules`, `verbatimModuleSyntax`, and `erasableSyntaxOnly`.
2. Every TypeScript package defines a dedicated `tsconfig.typecheck.json` covering `src`, `test`, and `types/global.d.ts` (for `globalThis.__UI_SDK_STRICT__`), and `packages/svelte/tsconfig.json` includes `test/**/*.ts`, `test/**/*.svelte`, and `../../types/global.d.ts`.
3. `turbo.json` declares `"globalDependencies": ["tsconfig.base.json", "types/**"]` so global compiler or ambient-type changes always invalidate cached builds and typechecks.
4. `@fluent-ui-sdk/svelte` is the sole package permitted to set `"exactOptionalPropertyTypes": false`, because Svelte 5's `svelte2tsx` emits `T | undefined` for `bind:*` (`$bindable()`) props and optional `{children}` snippets, which conflicts with upstream `@ui-sdk/svelte` declarations (`value?: string[]`, `children?: Snippet<...>`) that omit `| undefined`.

## Consequences

- Both production and test code are typechecked under strict compiler guarantees across all 10 packages.
- The single compiler relaxation (`exactOptionalPropertyTypes: false` in `packages/svelte/tsconfig.json`) is explicitly scoped and documented rather than weakening `tsconfig.base.json`.
