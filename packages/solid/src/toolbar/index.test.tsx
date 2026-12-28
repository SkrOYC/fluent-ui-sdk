import { describe, expect, it, afterEach, vi } from "vitest";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  ToolbarGroup,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
});

describe("Fluent Solid Toolbar", () => {
  it("renders toolbar with Fluent attributes, handles click, and supports agent press", async () => {
    const onBold = vi.fn<(...args: unknown[]) => void>();
    const root = document.createElement("div");
    document.body.appendChild(root);

    dispose = render(
      () => (
        <Toolbar aria-label="Formatting" size="small">
          <ToolbarGroup aria-label="Text styles">
            <ToolbarButton appearance="primary" onClick={onBold}>
              Bold
            </ToolbarButton>
            <ToolbarButton>Italic</ToolbarButton>
          </ToolbarGroup>
          <ToolbarDivider />
          <ToolbarButton>Underline</ToolbarButton>
        </Toolbar>
      ),
      root,
    );
    flush();

    const toolbar = root.querySelector('[role="toolbar"]') as HTMLElement;
    expect(toolbar).not.toBeNull();
    expect(toolbar.getAttribute("data-fluent")).toBe("toolbar");
    expect(toolbar.getAttribute("data-size")).toBe("small");

    const bold = root.querySelector('[data-fluent="toolbar-button"]') as HTMLButtonElement;
    expect(bold.getAttribute("data-appearance")).toBe("primary");

    bold.click();
    flush();
    expect(onBold).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Bold", action: "press" }],
    });
    expect(res.ok).toBe(true);
    expect(onBold).toHaveBeenCalledTimes(2);
  });
});
