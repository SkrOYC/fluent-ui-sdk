import { describe, expect, it, afterEach, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/vue";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  ToolbarGroup,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent Vue Toolbar", () => {
  it("renders toolbar with Fluent attributes, handles click, and supports agent press", async () => {
    const onBold = vi.fn<(...args: unknown[]) => void>();
    render({
      components: { Toolbar, ToolbarButton, ToolbarDivider, ToolbarGroup },
      setup() {
        return { onBold };
      },
      template: `
        <Toolbar aria-label="Formatting" size="small">
          <ToolbarGroup aria-label="Text styles">
            <ToolbarButton appearance="primary" @click="onBold">Bold</ToolbarButton>
            <ToolbarButton>Italic</ToolbarButton>
          </ToolbarGroup>
          <ToolbarDivider />
          <ToolbarButton>Underline</ToolbarButton>
        </Toolbar>
      `,
    });

    const toolbar = screen.getByRole("toolbar", { name: "Formatting" });
    expect(toolbar.getAttribute("data-fluent")).toBe("toolbar");
    expect(toolbar.getAttribute("data-size")).toBe("small");

    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold.getAttribute("data-fluent")).toBe("toolbar-button");
    expect(bold.getAttribute("data-appearance")).toBe("primary");

    await fireEvent.click(bold);
    expect(onBold).toHaveBeenCalledTimes(1);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Bold", action: "press" }],
    });
    expect(res.ok).toBe(true);
    expect(onBold).toHaveBeenCalledTimes(2);
  });
});
