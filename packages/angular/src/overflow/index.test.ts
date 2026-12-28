import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import {
  Overflow,
  OverflowDivider,
  OverflowItem,
  OverflowMenuTrigger,
} from "../../dist/overflow/index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [Overflow, OverflowItem, OverflowDivider, OverflowMenuTrigger],
  template: `
    <div
      fluentOverflow
      label="Actions overflow"
      [defaultOverflowingIds]="['export']"
    >
      <div fluentOverflowItem value="copy" [priority]="1">Copy</div>
      <div fluentOverflowItem value="export" [priority]="2">Export</div>
      <div fluentOverflowDivider value="div-1" groupId="primary"></div>
      <div fluentOverflowItem value="save" pinned>Save</div>
      <button fluentOverflowMenuTrigger type="button">More</button>
    </div>
  `,
})
class TestHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Angular Overflow", () => {
  it("hides overflowing items, shows menu trigger, and responds to agent actions", async () => {
    TestBed.configureTestingModule({ imports: [TestHost] });
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector(
      '[data-fluent="overflow"]',
    ) as HTMLElement;
    expect(root.getAttribute("data-overflow-count")).toBe("1");

    const items = root.querySelectorAll<HTMLElement>(
      '[data-fluent="overflow-item"]',
    );
    expect(items[1]?.hasAttribute("hidden")).toBe(true);

    const trigger = must(root.querySelector<HTMLElement>(
      '[data-fluent="overflow-menu-trigger"]',
    ));
    expect(trigger.hasAttribute("hidden")).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Actions overflow", action: "reset" }],
    });
    fixture.detectChanges();
    expect(res.ok, res.error?.message).toBe(true);
    expect(items[1]?.hasAttribute("hidden")).toBe(false);
    expect(trigger.hasAttribute("hidden")).toBe(true);
  });
});
