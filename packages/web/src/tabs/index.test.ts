import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyFluentTabs,
  applyFluentTabsList,
  applyFluentTabsPanel,
  applyFluentTabsTab,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;

afterEach(() => {
  container?.remove();
  container = null;
});

describe("Web Components Tabs", () => {
  it("switches tabs on click, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    container.innerHTML = `
      <ui-tabs default-value="overview">
        <ui-tabs-list>
          <ui-tabs-tab value="overview"><button type="button">Overview</button></ui-tabs-tab>
          <ui-tabs-tab value="settings"><button type="button">Settings</button></ui-tabs-tab>
        </ui-tabs-list>
        <ui-tabs-panel value="overview">Overview content</ui-tabs-panel>
        <ui-tabs-panel value="settings">Settings content</ui-tabs-panel>
      </ui-tabs>
    `;
    document.body.appendChild(container);
    await Promise.resolve();

    const root = must(container.querySelector<HTMLElement>("ui-tabs"));
    const list = must(container.querySelector<HTMLElement>("ui-tabs-list"));
    const tabs = Array.from(
      container.querySelectorAll<HTMLButtonElement>("ui-tabs-tab button"),
    );
    const panels = Array.from(
      container.querySelectorAll<HTMLElement>("ui-tabs-panel"),
    );

    applyFluentTabs(root, { appearance: "subtle", size: "large" });
    applyFluentTabsList(list);
    for (const t of tabs) applyFluentTabsTab(t);
    for (const p of panels) applyFluentTabsPanel(p);

    expect(root.getAttribute("data-appearance")).toBe("subtle");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");

    tabs[1]?.click();
    await Promise.resolve();
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Overview", action: "press" }],
    });
    await Promise.resolve();
    expect(res.ok, res.error?.message).toBe(true);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  });
});
