import {
  FluentProvider,
  Popover as UpstreamPopover,
  PopoverSurface as UpstreamPopoverSurface,
  PopoverTrigger as UpstreamPopoverTrigger,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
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

describe("React Popover", () => {
  it("matches upstream Fluent Popover dialog role, renders Fluent attributes & arrow, and closes cleanly", () => {
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamPopover open trapFocus>
            <UpstreamPopoverTrigger>
              <button type="button">Upstream trigger</button>
            </UpstreamPopoverTrigger>
            <UpstreamPopoverSurface>Upstream surface</UpstreamPopoverSurface>
          </UpstreamPopover>
        </FluentProvider>

        <Popover>
          <PopoverTrigger>Open popover</PopoverTrigger>
          <PopoverContent appearance="brand" size="large">
            <PopoverArrow />
            <PopoverTitle>Quick info</PopoverTitle>
            <PopoverDescription>Details about this setting.</PopoverDescription>
            <PopoverClose>Close</PopoverClose>
          </PopoverContent>
        </Popover>
      </div>,
    );

    const upstream = screen.getByRole("dialog");
    expect(upstream.getAttribute("role")).toBe("dialog");

    const trigger = screen.getByRole("button", { name: "Open popover" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(trigger);

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("role")).toBe(upstream.getAttribute("role"));
    expect(content?.getAttribute("data-appearance")).toBe("brand");
    expect(content?.getAttribute("data-size")).toBe("large");
    expect(content?.getAttribute("aria-labelledby")).toBeTruthy();
    expect(content?.getAttribute("aria-describedby")).toBeTruthy();

    const arrow = content?.querySelector('[data-fluent="popover-arrow"]');
    expect(arrow).not.toBeNull();

    const closeBtn = screen.getByRole("button", {
      name: "Close",
      hidden: true,
    });
    fireEvent.click(closeBtn);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("can be opened via @ui-sdk/core/agent", async () => {
    render(
      <Popover>
        <PopoverTrigger>Inspect</PopoverTrigger>
        <PopoverContent appearance="inverted" size="small">
          <PopoverTitle>Agent popover</PopoverTitle>
        </PopoverContent>
      </Popover>,
    );

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Inspect", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
    expect(content?.getAttribute("data-size")).toBe("small");
  });
});
