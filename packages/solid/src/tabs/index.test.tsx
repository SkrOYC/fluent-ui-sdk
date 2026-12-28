import { createAgent } from "@ui-sdk/core/agent";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./index.jsx";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;
let dispose: (() => void) | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

describe("Solid Tabs", () => {
  it("switches tabs on click, applies Fluent attributes, and supports agent press", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
        <Tabs defaultValue="overview" appearance="subtle" size="large">
          <TabsList>
            <TabsTab value="overview">Overview</TabsTab>
            <TabsTab value="settings">Settings</TabsTab>
          </TabsList>
          <TabsPanel value="overview">Overview content</TabsPanel>
          <TabsPanel value="settings">Settings content</TabsPanel>
        </Tabs>
      ),
      container,
    );
    flush();

    const root = must(container.querySelector<HTMLElement>('[data-fluent="tabs"]'));
    expect(root.getAttribute("data-appearance")).toBe("subtle");
    expect(root.getAttribute("data-size")).toBe("large");

    const tabs = Array.from(container.querySelectorAll<HTMLElement>('[role="tab"]'));
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    tabs[1]?.click();
    flush();
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Overview", action: "press" }],
    });
    flush();
    expect(res.ok, res.error?.message).toBe(true);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  });
});
