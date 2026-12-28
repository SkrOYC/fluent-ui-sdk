import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../dist/popover/index.js";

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

@Component({
  standalone: true,
  imports: [
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverArrow,
    PopoverTitle,
    PopoverDescription,
    PopoverClose,
  ],
  template: `
    <div uiPopover>
      <button uiPopoverTrigger type="button">Open popover</button>
      <div fluentPopoverContent appearance="brand" size="large">
        <div fluentPopoverArrow></div>
        <h2 fluentPopoverTitle>Quick info</h2>
        <p fluentPopoverDescription>Details about this setting.</p>
        <button fluentPopoverClose type="button">Close</button>
      </div>
    </div>
  `,
})
class TestHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Angular Popover", () => {
  it("opens, applies Fluent attributes, closes, and supports agent press", async () => {
    TestBed.configureTestingModule({ imports: [TestHost] });
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      "button[uiPopoverTrigger]",
    ) as HTMLButtonElement;
    expect(trigger).not.toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    trigger.click();
    fixture.detectChanges();

    const content = document.querySelector<HTMLElement>(
      '[data-fluent="popover-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("data-appearance")).toBe("brand");
    expect(content?.getAttribute("data-size")).toBe("large");
    expect(
      content?.querySelector('[data-fluent="popover-arrow"]'),
    ).not.toBeNull();

    const closeBtn = content?.querySelector<HTMLButtonElement>(
      '[data-fluent="popover-close"]',
    );
    expect(closeBtn).not.toBeNull();
    must(closeBtn).click();
    fixture.detectChanges();

    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Open popover", action: "press" }],
    });
    fixture.detectChanges();
    expect(res.ok, res.error?.message).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});
