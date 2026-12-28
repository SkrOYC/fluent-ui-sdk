import { badge } from "@fluent-ui-sdk/primitives/badge";
import { messageBar } from "@fluent-ui-sdk/primitives/message-bar";
import { checkServer } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  applyFluentButton,
  type ButtonAppearance,
  type ButtonShape,
  type ButtonSize,
} from "./button/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/web SSR & property invariants", () => {
  it("renders custom primitives cleanly on the server via checkServer", () => {
    const badgeHtml = checkServer(
      badge,
      { appearance: "tint", color: "success" },
      "<root>Ready</root>",
    );
    expect(badgeHtml).toContain('data-fluent="badge"');

    const msgHtml = checkServer(messageBar, { intent: "error" }, "<root><body>Error</body></root>");
    expect(msgHtml).toContain('data-intent="error"');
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
          const btn = document.createElement("button");
          applyFluentButton(btn, { appearance, size, shape });
          expect(btn.getAttribute("data-fluent")).toBe("button");
          expect(btn.getAttribute("data-appearance")).toBe(appearance);
          expect(btn.getAttribute("data-size")).toBe(size);
          expect(btn.getAttribute("data-shape")).toBe(shape);
        },
      ),
      { numRuns: 20 },
    );
  });
});
