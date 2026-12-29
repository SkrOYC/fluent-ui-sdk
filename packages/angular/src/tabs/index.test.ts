import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../dist/tabs/index.js";
import { asInstance, asInstances } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Angular Tabs", () => {
  it("switches tabs on click, applies Fluent attributes, and supports agent press", async () => {
    @Component({
      standalone: true,
      imports: [Tabs, TabsList, TabsTab, TabsPanel],
      template: `
        <div fluentTabs defaultValue="overview" appearance="subtle" size="large">
          <div fluentTabsList>
            <button type="button" fluentTabsTab value="overview">Overview</button>
            <button type="button" fluentTabsTab value="settings">Settings</button>
          </div>
          <div fluentTabsPanel value="overview">Overview content</div>
          <div fluentTabsPanel value="settings">Settings content</div>
        </div>
      `,
    })
    class TestHost {}

    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="tabs"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-appearance")).toBe("subtle");
    expect(root.getAttribute("data-size")).toBe("large");

    const tabs = asInstances(fixture.nativeElement.querySelectorAll('[role="tab"]'), HTMLElement);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    tabs[1]?.click();
    fixture.detectChanges();
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Overview", action: "press" }],
    });
    fixture.detectChanges();
    expect(res.ok, res.error?.message).toBe(true);
    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  });
});
