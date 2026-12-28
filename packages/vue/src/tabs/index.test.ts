import { createAgent } from "@ui-sdk/core/agent";
import { createApp, h, nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./index.js";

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

describe("Vue Tabs", () => {
  it("switches tabs on click, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const app = createApp({
      render() {
        return h(
          Tabs,
          { defaultValue: "overview", appearance: "subtle", size: "large" },
          {
            default: () => [
              h(TabsList, null, {
                default: () => [
                  h(TabsTab, { value: "overview" }, { default: () => "Overview" }),
                  h(TabsTab, { value: "settings" }, { default: () => "Settings" }),
                ],
              }),
              h(TabsPanel, { value: "overview" }, { default: () => "Overview content" }),
              h(TabsPanel, { value: "settings" }, { default: () => "Settings content" }),
            ],
          },
        );
      },
    });
    app.mount(container);
    unmountApp = () => app.unmount();
    await nextTick();

    const root = must(container.querySelector<HTMLElement>('[data-fluent="tabs"]'));
    expect(root.getAttribute("data-appearance")).toBe("subtle");
    expect(root.getAttribute("data-size")).toBe("large");

    const tabs = Array.from(container.querySelectorAll<HTMLElement>('[role="tab"]'));
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    tabs[1]?.click();
    await nextTick();
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Overview", action: "press" }],
    });
    await nextTick();
    expect(res.ok, res.error?.message).toBe(true);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  });
});
