import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import TabsFixture from "../../test/tabs/TabsFixture.svelte";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("Svelte Tabs", () => {
  it("switches tabs with bind:value, applies Fluent attributes, and supports agent press", async () => {
    render(TabsFixture);

    const root = must(document.querySelector<HTMLElement>('[data-fluent="tabs"]'));
    expect(root.getAttribute("data-appearance")).toBe("subtle");
    expect(root.getAttribute("data-size")).toBe("large");

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    const settingsTab = screen.getByRole("tab", { name: "Settings" });
    expect(overviewTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByTestId("selected-tab").textContent).toBe("overview");

    await fireEvent.click(settingsTab);
    expect(settingsTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByTestId("selected-tab").textContent).toBe("settings");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Overview", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(overviewTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByTestId("selected-tab").textContent).toBe("overview");
  });
});
