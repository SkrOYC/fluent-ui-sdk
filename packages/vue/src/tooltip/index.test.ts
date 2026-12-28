import { createApp, h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "./index.js";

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
let unmountApp: (() => void) | null = null;

afterEach(() => {
  unmountApp?.();
  unmountApp = null;
  container?.remove();
  container = null;
});

function createMousePointerEnter(): PointerEvent {
  return new PointerEvent("pointerenter", {
    bubbles: true,
    pointerType: "mouse",
  });
}

describe("Vue Tooltip", () => {
  it("opens on hover, applies Fluent attributes, and closes on Escape", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const app = createApp({
      render() {
        return h(
          Tooltip,
          { delay: 0, shortcut: "mod+s" },
          {
            default: () => [
              h(TooltipTrigger, null, { default: () => "Save" }),
              h(
                TooltipContent,
                { appearance: "inverted" },
                {
                  default: () => [
                    h(TooltipArrow),
                    "Save changes",
                    h(TooltipShortcut),
                  ],
                },
              ),
            ],
          },
        );
      },
    });
    app.mount(container);
    unmountApp = () => app.unmount();
    await nextTick();

    const trigger = must(container.querySelector<HTMLButtonElement>("button"));
    const content = document.querySelector<HTMLElement>(
      '[data-fluent="tooltip-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("role")).toBe("tooltip");
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
    expect(content?.hasAttribute("data-open")).toBe(false);

    trigger.dispatchEvent(createMousePointerEnter());
    await nextTick();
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
    await nextTick();
    expect(content?.hasAttribute("data-open")).toBe(false);
  });
});
