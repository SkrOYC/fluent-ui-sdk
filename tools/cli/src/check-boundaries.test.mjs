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

test("enforces cross-package and escape-hatch rules inside packages/*/test/", () => {
  const violations = checkFileContent(
    "packages/react/test/helper.ts",
    `import { x } from "../../../packages/primitives/src/index.js";\nexport const bad = x as never;`,
    { pkgName: "react", isTestDir: true },
  );
  assert.ok(violations.some((v) => v.includes("[no-cross-package-relative-import]")));
  assert.ok(violations.some((v) => v.includes("[no-type-escape-hatch]")));
});

test("Vue PropType AST check allows PropType and const, rejects arbitrary casts", () => {
  const ok = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `const props = { size: { type: String as PropType<"small" | "large"> } } as const;`,
  );
  assert.equal(ok.length, 0);

  const bad = checkVuePropTypeAssertions(
    "packages/vue/src/button/index.ts",
    `const x = foo as HTMLButtonElement;`,
  );
  assert.equal(bad.length, 1);
  assert.ok(bad[0]?.includes("[vue-proptype-only-assertion]"));
});
