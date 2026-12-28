import {
  FluentProvider,
  Tooltip as UpstreamTooltip,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("React Tooltip", () => {
  it("matches upstream Fluent Tooltip role", () => {
    render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamTooltip
          content="Upstream hint"
          relationship="description"
          visible
        >
          <button type="button">Upstream button</button>
        </UpstreamTooltip>
      </FluentProvider>,
    );
    expect(screen.getByRole("tooltip").getAttribute("role")).toBe("tooltip");
  });

  it("opens on hover with inverted appearance, renders arrow & shortcut, and closes on Escape", () => {
    render(
      <Tooltip delay={0} shortcut="mod+s">
        <TooltipTrigger>Save</TooltipTrigger>
        <TooltipContent appearance="inverted">
          <TooltipArrow />
          Save changes
          <TooltipShortcut />
        </TooltipContent>
      </Tooltip>,
    );

    const trigger = screen.getByRole("button", { name: "Save" });
    const content = document.querySelector<HTMLElement>(
      '[data-fluent="tooltip-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("role")).toBe("tooltip");
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
    expect(content?.hasAttribute("data-open")).toBe(false);

    fireEvent.pointerEnter(trigger, { pointerType: "mouse" });
    expect(content?.hasAttribute("data-open")).toBe(true);
    expect(
      content?.querySelector('[data-fluent="tooltip-arrow"]'),
    ).not.toBeNull();
    expect(
      content?.querySelector('[data-fluent="tooltip-shortcut"]'),
    ).not.toBeNull();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(content?.hasAttribute("data-open")).toBe(false);
  });
});
