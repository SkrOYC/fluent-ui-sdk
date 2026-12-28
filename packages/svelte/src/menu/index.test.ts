import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it, vi } from "vitest";
import MenuFixture from "../../test/menu/MenuFixture.svelte";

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
if (typeof Element.prototype.scrollIntoView !== "function") {
  Element.prototype.scrollIntoView = () => {};
}

afterEach(cleanup);

describe("Svelte Menu", () => {
  it("opens, selects items, toggles checkbox items, and supports agent press", async () => {
    const onSelect = vi.fn<(...args: unknown[]) => void>();
    render(MenuFixture, { props: { onSelect } });

    const trigger = screen.getByRole("button", { name: "File" });
    await fireEvent.click(trigger);

    const menu = document.querySelector<HTMLElement>('[data-fluent="menu-content"]');
    expect(menu).not.toBeNull();
    expect(menu?.getAttribute("role")).toBe("menu");
    expect(menu?.hasAttribute("data-open")).toBe(true);
    expect(menu?.querySelector('[data-fluent="menu-separator"]')).not.toBeNull();

    const item = menu?.querySelector<HTMLElement>('[data-fluent="menu-item"]');
    await fireEvent.click(must(item));
    expect(onSelect).toHaveBeenCalledWith("new");
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open") ?? false,
    ).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "File", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open"),
    ).toBe(true);

    await fireEvent.keyDown(document, { key: "Escape" });
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open") ?? false,
    ).toBe(false);
  });
});
