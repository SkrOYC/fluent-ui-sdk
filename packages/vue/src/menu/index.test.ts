import { createAgent } from "@ui-sdk/core/agent";
import { createApp, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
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
if (typeof Element.prototype.scrollIntoView !== "function") {
  Element.prototype.scrollIntoView = () => {};
}

let container: HTMLDivElement | null = null;
let unmountApp: (() => void) | null = null;

afterEach(() => {
  unmountApp?.();
  unmountApp = null;
  container?.remove();
  container = null;
});

describe("Vue Menu", () => {
  it("opens, selects items, applies Fluent attributes, and supports agent press", async () => {
    const onSelect = vi.fn<(...args: unknown[]) => void>();
    container = document.createElement("div");
    document.body.appendChild(container);
    const app = createApp({
      render() {
        return h(Menu, null, {
          default: () => [
            h(MenuTrigger, null, { default: () => "File" }),
            h(MenuContent, null, {
              default: () => [
                h(MenuGroup, null, {
                  default: () => [
                    h(MenuGroupLabel, null, { default: () => "Document" }),
                    h(
                      MenuItem,
                      {
                        value: "new",
                        shortcut: "mod+n",
                        onSelect: () => onSelect("new"),
                      },
                      {
                        default: () => ["New file", h(MenuShortcut)],
                      },
                    ),
                  ],
                }),
                h(MenuSeparator),
                h(
                  MenuCheckboxItem,
                  { value: "autosave", defaultChecked: false },
                  { default: () => "Auto save" },
                ),
              ],
            }),
          ],
        });
      },
    });
    app.mount(container);
    unmountApp = () => app.unmount();
    await nextTick();

    const trigger = must(container.querySelector<HTMLButtonElement>("button"));
    trigger.click();
    await nextTick();

    const menu = document.querySelector<HTMLElement>('[data-fluent="menu-content"]');
    expect(menu).not.toBeNull();
    expect(menu?.getAttribute("role")).toBe("menu");
    expect(menu?.hasAttribute("data-open")).toBe(true);

    const item = menu?.querySelector<HTMLElement>('[data-fluent="menu-item"]');
    item?.click();
    await nextTick();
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
    await nextTick();
    expect(res.ok, res.error?.message).toBe(true);
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open"),
    ).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    await nextTick();
    expect(
      document
        .querySelector<HTMLElement>('[data-fluent="menu-content"]')
        ?.hasAttribute("data-open") ?? false,
    ).toBe(false);
  });
});
