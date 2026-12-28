import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import PopoverFixture from "../../test/popover/PopoverFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("Svelte Popover", () => {
  it("opens, applies Fluent appearance/size/arrow, and closes", async () => {
    render(PopoverFixture, { props: { appearance: "brand", size: "large" } });

    const trigger = screen.getByRole("button", { name: "Open popover" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await fireEvent.click(trigger);

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-appearance")).toBe("brand");
    expect(content?.getAttribute("data-size")).toBe("large");
    expect(
      content?.querySelector('[data-fluent="popover-arrow"]'),
    ).not.toBeNull();

    const closeBtn = screen.getByRole("button", {
      name: "Close",
      hidden: true,
    });
    await fireEvent.click(closeBtn);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens via @ui-sdk/core/agent", async () => {
    render(PopoverFixture, { props: { appearance: "inverted", size: "small" } });

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Open popover", action: "press" }],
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
