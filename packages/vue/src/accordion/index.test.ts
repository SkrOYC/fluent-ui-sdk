import { createAgent } from "@ui-sdk/core/agent";
import { createApp, h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;
let unmountApp: (() => void) | null = null;

afterEach(() => {
  unmountApp?.();
  unmountApp = null;
  container?.remove();
  container = null;
});

describe("Vue Accordion", () => {
  it("expands and collapses items on click, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const app = createApp({
      render() {
        return h(
          Accordion,
          {
            defaultValue: ["item-1"],
            collapsible: true,
            size: "large",
            expandIconPosition: "end",
          },
          {
            default: () => [
              h(
                AccordionItem,
                { value: "item-1" },
                {
                  default: () => [
                    h(AccordionHeader, null, {
                      default: () =>
                        h(AccordionTrigger, null, { default: () => "General" }),
                    }),
                    h(AccordionPanel, null, {
                      default: () => "General settings content",
                    }),
                  ],
                },
              ),
              h(
                AccordionItem,
                { value: "item-2" },
                {
                  default: () => [
                    h(AccordionHeader, null, {
                      default: () =>
                        h(AccordionTrigger, null, { default: () => "Security" }),
                    }),
                    h(AccordionPanel, null, {
                      default: () => "Security settings content",
                    }),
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

    const root = must(container.querySelector<HTMLElement>('[data-fluent="accordion"]'));
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-expand-icon-position")).toBe("end");

    const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>("button"));
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("false");

    buttons[1]?.click();
    await nextTick();
    expect(buttons[1]?.getAttribute("aria-expanded")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "General", action: "press" }],
    });
    await nextTick();
    expect(res.ok, res.error?.message).toBe(true);
    expect(buttons[0]?.getAttribute("aria-expanded")).toBe("true");
  });
});
