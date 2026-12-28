import { cleanup, render } from "@testing-library/react";
import * as fc from "fast-check";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { Badge } from "./badge/index.js";
import {
  Button,
  type ButtonAppearance,
  type ButtonShape,
  type ButtonSize,
} from "./button/index.js";
import { MessageBar, MessageBarBody, MessageBarTitle } from "./message-bar/index.js";
import { ToggleButton } from "./toggle-button/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/react SSR & property invariants", () => {
  it("renders core Fluent components cleanly on the server via renderToString", () => {
    const html = renderToString(
      <div>
        <Button appearance="primary" size="large" shape="circular">
          Save
        </Button>
        <ToggleButton appearance="subtle" size="small">
          Mute
        </ToggleButton>
        <Badge appearance="tint" color="success">
          Ready
        </Badge>
        <MessageBar intent="info">
          <MessageBarBody>
            <MessageBarTitle>Status</MessageBarTitle>
            All systems operational.
          </MessageBarBody>
        </MessageBar>
      </div>,
    );
    expect(html).toContain('data-fluent="button"');
    expect(html).toContain('data-appearance="primary"');
    expect(html).toContain('data-fluent="toggle-button"');
    expect(html).toContain('data-fluent="badge"');
    expect(html).toContain('data-intent="info"');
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
          const { container, unmount } = render(
            <Button appearance={appearance} size={size} shape={shape}>
              Action
            </Button>,
          );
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
