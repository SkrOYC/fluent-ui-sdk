import { cleanup, fireEvent, render, screen } from "@testing-library/vue";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { createAgent } from "../agent/index.js";
import {
  TeachingPopover,
  TeachingPopoverArrow,
  TeachingPopoverBody,
  TeachingPopoverClose,
  TeachingPopoverFooter,
  TeachingPopoverHeader,
  TeachingPopoverSurface,
  TeachingPopoverTitle,
  TeachingPopoverTrigger,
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

describe("Vue TeachingPopover", () => {
  it("opens, renders Fluent attributes & structure, closes, and supports agent press", async () => {
    const Host = defineComponent({
      render() {
        return h(TeachingPopover, null, {
          default: () => [
            h(TeachingPopoverTrigger, null, { default: () => "Learn more" }),
            h(
              TeachingPopoverSurface,
              { appearance: "brand", size: "large" },
              {
                default: () => [
                  h(TeachingPopoverArrow),
                  h(TeachingPopoverHeader, null, {
                    default: () => "Tip 1 of 3",
                  }),
                  h(TeachingPopoverTitle, null, {
                    default: () => "New keyboard shortcuts",
                  }),
                  h(TeachingPopoverBody, null, {
                    default: () => "Press Ctrl+K anywhere to jump to commands.",
                  }),
                  h(
                    TeachingPopoverFooter,
                    { layout: "vertical" },
                    {
                      default: () =>
                        h(TeachingPopoverClose, null, {
                          default: () => "Got it",
                        }),
                    },
                  ),
                ],
              },
            ),
          ],
        });
      },
    });

    render(Host);

    const trigger = screen.getByRole("button", { name: "Learn more" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await fireEvent.click(trigger);

    const surface = document.querySelector<HTMLElement>(
      '[data-fluent="teaching-popover-surface"]',
    );
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("data-appearance")).toBe("brand");
    expect(surface?.getAttribute("data-size")).toBe("large");
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-header"]'),
    ).not.toBeNull();
    expect(
      surface
        ?.querySelector('[data-fluent="teaching-popover-footer"]')
        ?.getAttribute("data-layout"),
    ).toBe("vertical");

    const closeBtn = screen.getByRole("button", {
      name: "Got it",
      hidden: true,
    });
    await fireEvent.click(closeBtn);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});
