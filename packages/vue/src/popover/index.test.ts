import { createAgent } from "@ui-sdk/core/agent";
import { createApp, h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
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

function mountPopover(appearance: "default" | "brand" | "inverted" = "brand") {
  container = document.createElement("div");
  document.body.appendChild(container);
  const app = createApp({
    render() {
      return h(Popover, null, {
        default: () => [
          h(PopoverTrigger, null, { default: () => "Open popover" }),
          h(
            PopoverContent,
            { appearance, size: "large" },
            {
              default: () => [
                h(PopoverArrow),
                h(PopoverTitle, null, { default: () => "Quick info" }),
                h(PopoverDescription, null, {
                  default: () => "Details about this setting.",
                }),
                h(PopoverClose, null, { default: () => "Close" }),
              ],
            },
          ),
        ],
      });
    },
  });
  app.mount(container);
  unmountApp = () => app.unmount();
}

describe("Vue Popover", () => {
  it("opens, applies Fluent attributes, and closes", async () => {
    mountPopover("brand");
    await nextTick();

    const trigger = must(must(container).querySelector<HTMLButtonElement>("button"));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    trigger.click();
    await nextTick();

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
    await nextTick();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens via @ui-sdk/core/agent", async () => {
    mountPopover("inverted");
    await nextTick();

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Open popover", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    await nextTick();

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
  });
});
