import { createAgent } from "@ui-sdk/core/agent";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./index.jsx";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

let container: HTMLDivElement | null = null;
let dispose: (() => void) | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

function mountPopover(appearance: "default" | "brand" | "inverted" = "brand") {
  container = document.createElement("div");
  document.body.appendChild(container);
  dispose = render(
    () => (
      <Popover>
        <PopoverTrigger>Open popover</PopoverTrigger>
        <PopoverContent appearance={appearance} size="large">
          <PopoverArrow />
          <PopoverTitle>Quick info</PopoverTitle>
          <PopoverDescription>Details about this setting.</PopoverDescription>
          <PopoverClose>Close</PopoverClose>
        </PopoverContent>
      </Popover>
    ),
    container,
  );
  flush();
}

describe("Solid Popover", () => {
  it("opens, applies Fluent attributes, and closes", () => {
    mountPopover("brand");

    const trigger = must(must(container).querySelector<HTMLButtonElement>("button"));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    trigger.click();
    flush();

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-appearance")).toBe("brand");
    expect(content?.getAttribute("data-size")).toBe("large");
    expect(
      content?.querySelector('[data-fluent="popover-arrow"]'),
    ).not.toBeNull();

    const closeBtn = must(must(content).querySelector<HTMLButtonElement>(
      '[data-fluent="popover-close"]',
    ));
    closeBtn.click();
    flush();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens via @ui-sdk/core/agent", async () => {
    mountPopover("inverted");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Open popover", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    flush();

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
  });
});
