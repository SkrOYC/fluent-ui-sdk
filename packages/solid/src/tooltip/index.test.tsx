import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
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

function createMousePointerEnter(): PointerEvent {
  return new PointerEvent("pointerenter", {
    bubbles: true,
    pointerType: "mouse",
  });
}

describe("Solid Tooltip", () => {
  it("opens on hover, applies Fluent attributes, and closes on Escape", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
        <Tooltip delay={0} shortcut="mod+s">
          <TooltipTrigger>Save</TooltipTrigger>
          <TooltipContent appearance="inverted">
            <TooltipArrow />
            Save changes
            <TooltipShortcut />
          </TooltipContent>
        </Tooltip>
      ),
      container,
    );
    flush();

    const trigger = must(container.querySelector<HTMLButtonElement>("button"));
    const content = document.querySelector<HTMLElement>(
      '[data-fluent="tooltip-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("role")).toBe("tooltip");
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
    expect(content?.hasAttribute("data-open")).toBe(false);

    trigger.dispatchEvent(createMousePointerEnter());
    flush();
    expect(content?.hasAttribute("data-open")).toBe(true);
    expect(
      content?.querySelector('[data-fluent="tooltip-arrow"]'),
    ).not.toBeNull();
    expect(
      content?.querySelector('[data-fluent="tooltip-shortcut"]'),
    ).not.toBeNull();

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    flush();
    expect(content?.hasAttribute("data-open")).toBe(false);
  });
});
