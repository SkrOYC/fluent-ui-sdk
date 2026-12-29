import assert from "node:assert/strict";
import test from "node:test";
import { checkFileContent, checkVuePropTypeAssertions } from "./check-boundaries.mjs";

test("catches Vue, Angular, and Svelte inline style template directives", () => {
  const vue = checkFileContent(
    "packages/vue/src/button/index.ts",
    `<button :style="{ color: 'red' }">Save</button>`,
    { pkgName: "vue" },
  );
  assert.ok(vue.some((v) => v.includes("[no-inline-styles-in-adapter]")));

  const angularProp = checkFileContent(
    "packages/angular/src/button/index.ts",
    `<button [style.color]="'red'">Save</button>`,
    { pkgName: "angular" },
  );
  assert.ok(angularProp.some((v) => v.includes("[no-inline-styles-in-adapter]")));

  const angularMap = checkFileContent(
    "packages/angular/src/button/index.ts",
    `<button [style]="styleMap">Save</button>`,
    { pkgName: "angular" },
  );
  assert.ok(angularMap.some((v) => v.includes("[no-inline-styles-in-adapter]")));
});

test("catches Vue, Angular, and Svelte keyboard template bindings and ignores comments", () => {
  const vue = checkFileContent(
    "packages/vue/src/button/index.ts",
    `<button @keydown="handleKey">Save</button>`,
    { pkgName: "vue" },
  );
  assert.ok(vue.some((v) => v.includes("[no-keyboard-logic-in-adapter]")));

  const angular = checkFileContent(
    "packages/angular/src/button/index.ts",
    `<button (keydown)="handleKey($event)">Save</button>`,
    { pkgName: "angular" },
  );
  assert.ok(angular.some((v) => v.includes("[no-keyboard-logic-in-adapter]")));

  const svelte = checkFileContent(
    "packages/svelte/src/button/Button.svelte",
    `<button on:keydown={handleKey}>Save</button>`,
    { pkgName: "svelte" },
  );
  assert.ok(svelte.some((v) => v.includes("[no-keyboard-logic-in-adapter]")));

  const commentsOnly = checkFileContent(
    "packages/vue/src/button/index.ts",
    `/* :style and role="button" are disallowed */\n// @keydown and setTimeout(fn, 0) are disallowed\nexport const ok = true;`,
    { pkgName: "vue" },
  );
  assert.equal(commentsOnly.length, 0);
});

test("enforces cross-package, dynamic import (including template literal), side-effect import, @ui-sdk/web barrel, and escape-hatch rules", () => {
  const violations = checkFileContent(
    "packages/react/test/helper.ts",
    `import { x } from "../../../packages/primitives/src/index.js";\nexport const bad = x as never;`,
    { pkgName: "react", isTestDir: true },
  );
  assert.ok(violations.some((v) => v.includes("[no-cross-package-relative-import]")));
  assert.ok(violations.some((v) => v.includes("[no-type-escape-hatch]")));

  const dynamicWeb = checkFileContent(
    "packages/web/src/button/index.ts",
    "export async function load() { return import(`@ui-sdk/web`); }",
    { pkgName: "web" },
  );
  assert.ok(dynamicWeb.some((v) => v.includes("[no-ui-sdk-root-barrel]")));

  const sideEffectInternal = checkFileContent(
    "packages/web/src/button/index.ts",
    `import "@ui-sdk/core/internal/secret";`,
    { pkgName: "web" },
  );
  assert.ok(sideEffectInternal.some((v) => v.includes("[no-ui-sdk-internal]")));
});

test("Vue PropType AST check allows Constructor as PropType and as const, rejects arbitrary casts", () => {
  const ok = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `import type { PropType } from "vue";\nconst props = { size: { type: String as PropType<"small" | "large"> }, val: { type: [String, Number] as PropType<string | number> } } as const;`,
  );
  assert.equal(ok.length, 0);

  const badNoImport = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `const props = { size: { type: String as PropType<"small"> } };`,
  );
  assert.equal(badNoImport.length, 1);

  const badAny = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `import type { PropType } from "vue";\nconst props = { a: { type: Object as PropType<any> }, b: { type: Object as PropType<unknown> }, c: { type: Object as PropType<string | any> } };`,
  );
  assert.equal(badAny.length, 3);

  const badCtor = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `const x = foo as PropType<string>;`,
  );
  assert.equal(badCtor.length, 1);
  assert.ok(badCtor[0]?.includes("[vue-proptype-only-assertion]"));

  const badType = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `const x = foo as HTMLButtonElement;`,
  );
  assert.equal(badType.length, 1);
  assert.ok(badType[0]?.includes("[vue-proptype-only-assertion]"));
});

test("handles AST edge cases for excuse comments, __UI_SDK_STRICT__, unsafe HTML, primitives globals, and React use client", () => {
  const blockTodo = checkFileContent(
    "packages/web/src/button/index.ts",
    `/* TODO: remove workaround */\nexport const x = 1;`,
    { pkgName: "web" },
  );
  assert.ok(blockTodo.some((v) => v.includes("[no-excuse-comments]")));

  const urlWithTodo = checkFileContent(
    "packages/web/src/button/index.ts",
    `export const url = "https://example.com/TODO";`,
    { pkgName: "web" },
  );
  assert.equal(urlWithTodo.length, 0);

  const stringStrict = checkFileContent(
    "packages/web/src/button/index.test.ts",
    `const s = "globalThis.__UI_SDK_STRICT__ = true";\nexport const x = s;`,
    { pkgName: "web" },
  );
  assert.ok(stringStrict.some((v) => v.includes("[require-ui-sdk-strict-in-tests]")));

  const htmlSink = checkFileContent(
    "packages/react/src/button/index.tsx",
    `"use client";\nexport function B() { return <div dangerouslySetInnerHTML={{ __html: "" }} />; }`,
    { pkgName: "react" },
  );
  assert.ok(htmlSink.some((v) => v.includes("[no-unsafe-html-sinks]")));

  const primGlobalRef = checkFileContent(
    "packages/primitives/src/badge/index.ts",
    `export const fn = setTimeout;`,
    { pkgName: "primitives" },
  );
  assert.ok(primGlobalRef.some((v) => v.includes("[no-primitives-ambient-globals]")));

  const primInjectedClock = checkFileContent(
    "packages/primitives/src/badge/index.ts",
    `export function run(clock: { setTimeout: () => void }) { clock.setTimeout(); return { window: 1 }; }`,
    { pkgName: "primitives" },
  );
  assert.equal(primInjectedClock.length, 0);

  const commentedUseClient = checkFileContent(
    "packages/react/src/button/index.tsx",
    `/* license */\n"use client";\nexport const Button = () => null;`,
    { pkgName: "react" },
  );
  assert.equal(commentedUseClient.length, 0);

  const fakeUseClient = checkFileContent(
    "packages/react/src/button/index.tsx",
    `"use client" + "foo";\nexport const Button = () => null;`,
    { pkgName: "react" },
  );
  assert.ok(fakeUseClient.some((v) => v.includes("[require-react-use-client]")));
});

test("no-solid-spread-after-fluent-attr flags spread after data-fluent in Solid TSX", () => {
  const bad = checkFileContent(
    "packages/solid/src/demo/index.tsx",
    `export function Demo(props: any) { return <div data-fluent="demo" {...props} />; }`,
    { pkgName: "solid" },
  );
  assert.ok(bad.some((v) => v.includes("[no-solid-spread-after-fluent-attr]")));

  const good = checkFileContent(
    "packages/solid/src/demo/index.tsx",
    `export function Demo(props: any) { return <div {...props} data-fluent="demo" />; }`,
    { pkgName: "solid" },
  );
  assert.ok(!good.some((v) => v.includes("[no-solid-spread-after-fluent-attr]")));
});
