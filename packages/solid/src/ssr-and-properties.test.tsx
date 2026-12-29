import { badge } from "@fluent-ui-sdk/primitives/badge";
import { messageBar } from "@fluent-ui-sdk/primitives/message-bar";
import { render } from "@solidjs/web";
import { checkServer } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  Button,
  type ButtonAppearance,
  type ButtonShape,
  type ButtonSize,
} from "./button/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/solid SSR & property invariants", () => {
  it("renders custom primitives cleanly on the server via checkServer", () => {
    const badgeHtml = checkServer(
      badge,
      { appearance: "tint", color: "success" },
      "<root>Ready</root>",
    );
    expect(badgeHtml).toContain('data-fluent="badge"');

    const msgHtml = checkServer(
      messageBar,
      { intent: "warning" },
      "<root><body>Notice</body></root>",
    );
    expect(msgHtml).toContain('data-intent="warning"');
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
          const container = document.createElement("div");
          document.body.append(container);
          const dispose = render(
            () => (
              <Button appearance={appearance} size={size} shape={shape}>
                Action
              </Button>
            ),
            container,
          );
          try {
            const btn = container.querySelector('[data-fluent="button"]');
            expect(btn?.getAttribute("data-appearance")).toBe(appearance);
            expect(btn?.getAttribute("data-size")).toBe(size);
            expect(btn?.getAttribute("data-shape")).toBe(shape);
          } finally {
            dispose();
            container.remove();
          }
        },
      ),
      { numRuns: 20 },
    );
  });
});
