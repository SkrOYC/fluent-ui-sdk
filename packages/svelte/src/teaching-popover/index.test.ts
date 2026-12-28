import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import TeachingPopoverFixture from "../../test/teaching-popover/TeachingPopoverFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("Svelte TeachingPopover", () => {
  it("opens, applies Fluent attributes & structure, closes, and supports agent press", async () => {
    render(TeachingPopoverFixture, {
      props: {
        appearance: "brand",
        size: "large",
        footerLayout: "vertical",
      },
    });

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
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-arrow"]'),
    ).not.toBeNull();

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
