import { cleanup, render, screen } from "@testing-library/svelte";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import AdapterContractsFixture from "../test/AdapterContractsFixture.svelte";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("@fluent-ui-sdk/svelte Wave 4 adapter contracts", () => {
  it("guards disabled Link href, supports inline Drawer, and tags Tree & SwatchPicker", async () => {
    const onDisabledClick = vi.fn<() => void>();
    const { container } = render(AdapterContractsFixture, {
      props: { onDisabledClick },
    });

    const link = screen.getByRole("link", { name: "Disabled Svelte Link" });
    expect(link.tagName).toBe("A");
    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("data-fluent")).toBe("link");

    const user = userEvent.setup();
    await user.click(link);
    expect(onDisabledClick).not.toHaveBeenCalled();

    expect(container.querySelector('[data-fluent="drawer-backdrop"]')).toBeNull();
    expect(container.querySelector('[data-fluent="drawer-handle"]')).toBeNull();

    const trigger = screen.getByRole("button", { name: "Toggle Inline" });
    await user.click(trigger);

    const contentId = trigger.getAttribute("aria-controls");
    expect(contentId).toBeTruthy();
    const content = contentId ? document.getElementById(contentId) : null;
    expect(content?.getAttribute("data-fluent")).toBe("drawer-content");
    expect(content?.getAttribute("data-type")).toBe("inline");
    expect(content?.getAttribute("aria-labelledby")).toBeTruthy();
    expect(content?.getAttribute("aria-describedby")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    expect(container.querySelector('[data-fluent="tree"]')).not.toBeNull();
    expect(container.querySelector('[data-fluent="swatch-picker"]')).not.toBeNull();
  });
});
