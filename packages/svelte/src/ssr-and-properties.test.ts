import { badge } from "@fluent-ui-sdk/primitives/badge";
import { messageBar } from "@fluent-ui-sdk/primitives/message-bar";
import { cleanup, render } from "@testing-library/svelte";
import { checkServer } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { afterEach, describe, expect, it } from "vitest";
import ButtonVariantFixture from "../test/ButtonVariantFixture.svelte";
import type { ButtonAppearance, ButtonShape, ButtonSize } from "./button/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte SSR & property invariants", () => {
  it("renders custom primitives cleanly on the server via checkServer", () => {
    const badgeHtml = checkServer(
      badge,
      { appearance: "tint", color: "success" },
      "<root>Ready</root>",
    );
    expect(badgeHtml).toContain('data-fluent="badge"');
    expect(badgeHtml).toContain('data-appearance="tint"');

    const msgHtml = checkServer(messageBar, { intent: "info" }, "<root><body>Notice</body></root>");
    expect(msgHtml).toContain('data-intent="info"');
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
          const { container, unmount } = render(ButtonVariantFixture, {
            props: { appearance, size, shape },
          });
          try {
            const btn = container.querySelector('[data-fluent="button"]');
            expect(btn?.getAttribute("data-appearance")).toBe(appearance);
            expect(btn?.getAttribute("data-size")).toBe(size);
            expect(btn?.getAttribute("data-shape")).toBe(shape);
          } finally {
            unmount();
          }
        },
      ),
      { numRuns: 20 },
    );
  });
});
