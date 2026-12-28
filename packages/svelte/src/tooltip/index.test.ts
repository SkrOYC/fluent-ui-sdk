import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import TooltipFixture from "../../test/tooltip/TooltipFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("Svelte Tooltip", () => {
  it("opens on hover, applies Fluent appearance/arrow/shortcut, and closes on Escape", async () => {
    render(TooltipFixture, { props: { appearance: "inverted", delay: 0 } });

    const trigger = screen.getByRole("button", { name: "Save" });
    const content = document.querySelector<HTMLElement>(
      '[data-fluent="tooltip-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("role")).toBe("tooltip");
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
    expect(content?.hasAttribute("data-open")).toBe(false);

    await fireEvent.pointerEnter(trigger, { pointerType: "mouse" });
    expect(content?.hasAttribute("data-open")).toBe(true);
    expect(
      content?.querySelector('[data-fluent="tooltip-arrow"]'),
    ).not.toBeNull();
    expect(
      content?.querySelector('[data-fluent="tooltip-shortcut"]'),
    ).not.toBeNull();

    await fireEvent.keyDown(document, { key: "Escape" });
    expect(content?.hasAttribute("data-open")).toBe(false);
  });
});
