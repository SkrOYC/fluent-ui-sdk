import {
  FluentProvider,
  Tab as UpstreamTab,
  TabList as UpstreamTabList,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("React Tabs", () => {
  it("matches upstream Fluent TabList roles", () => {
    render(
      <FluentProvider theme={webLightTheme}>
        <UpstreamTabList defaultSelectedValue="one">
          <UpstreamTab value="one">Overview</UpstreamTab>
          <UpstreamTab value="two">Details</UpstreamTab>
        </UpstreamTabList>
      </FluentProvider>,
    );
    expect(screen.getByRole("tablist")).toBeTruthy();
    expect(screen.getByRole("tab", { name: "Overview" })).toBeTruthy();
  });

  it("switches tabs on click, applies Fluent attributes, and supports agent press", async () => {
    render(
      <Tabs defaultValue="overview" appearance="subtle" size="large">
        <TabsList>
          <TabsTab value="overview">Overview</TabsTab>
          <TabsTab value="settings">Settings</TabsTab>
        </TabsList>
        <TabsPanel value="overview">Overview content</TabsPanel>
        <TabsPanel value="settings">Settings content</TabsPanel>
      </Tabs>,
    );

    const root = document.querySelector<HTMLElement>('[data-fluent="tabs"]');
    expect(root?.getAttribute("data-appearance")).toBe("subtle");
    expect(root?.getAttribute("data-size")).toBe("large");

    const overviewTab = screen.getByRole("tab", { name: "Overview" });
    const settingsTab = screen.getByRole("tab", { name: "Settings" });
    expect(overviewTab.getAttribute("aria-selected")).toBe("true");
    expect(settingsTab.getAttribute("aria-selected")).toBe("false");

    fireEvent.click(settingsTab);
    expect(settingsTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toContain("Settings content");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Overview", action: "press" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(overviewTab.getAttribute("aria-selected")).toBe("true");
  });
});
