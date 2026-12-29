import { cleanup, render } from "@testing-library/vue";
import * as fc from "fast-check";
import { afterEach, describe, expect, it } from "vitest";
import { createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { Badge } from "./badge/index.js";
import {
  Button,
  type ButtonAppearance,
  type ButtonShape,
  type ButtonSize,
} from "./button/index.js";
import { ToggleButton } from "./toggle-button/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/vue SSR & property invariants", () => {
  it("renders core Fluent components cleanly on the server via vue/server-renderer", async () => {
    const app = createSSRApp(
      defineComponent({
        render() {
          return h("div", [
            h(Button, { appearance: "primary", size: "large", shape: "circular" }, () => "Save"),
            h(ToggleButton, { appearance: "subtle", size: "small" }, () => "Mute"),
            h(Badge, { appearance: "tint", color: "success" }, () => "Ready"),
          ]);
        },
      }),
    );
    const html = await renderToString(app);
    expect(html).toContain('data-fluent="button"');
    expect(html).toContain('data-appearance="primary"');
    expect(html).toContain('data-fluent="toggle-button"');
    expect(html).toContain('data-fluent="badge"');
  });

  it("maps every Button variant combination faithfully to DOM data attributes", async () => {
    const appearances: ButtonAppearance[] = [
      "secondary",
      "primary",
      "outline",
      "subtle",
      "transparent",
    ];
    const sizes: ButtonSize[] = ["small", "medium", "large"];
    const shapes: ButtonShape[] = ["rounded", "circular", "square"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...appearances),
        fc.constantFrom(...sizes),
        fc.constantFrom(...shapes),
        (appearance, size, shape) => {
          const rendered = render(
            defineComponent({
              render() {
                return h(Button, { appearance, size, shape }, () => "Action");
              },
            }),
          );
          try {
            const btn = rendered.container.querySelector('[data-fluent="button"]');
            expect(btn?.getAttribute("data-appearance")).toBe(appearance);
            expect(btn?.getAttribute("data-size")).toBe(size);
            expect(btn?.getAttribute("data-shape")).toBe(shape);
          } finally {
            rendered.unmount();
          }
        },
      ),
      { numRuns: 20 },
    );
  });
});
