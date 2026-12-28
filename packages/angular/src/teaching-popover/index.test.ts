import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import {
  TeachingPopover,
  TeachingPopoverArrow,
  TeachingPopoverBody,
  TeachingPopoverClose,
  TeachingPopoverFooter,
  TeachingPopoverHeader,
  TeachingPopoverSurface,
  TeachingPopoverTitle,
  TeachingPopoverTrigger,
} from "../../dist/teaching-popover/index.js";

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
    TeachingPopover,
    TeachingPopoverTrigger,
    TeachingPopoverSurface,
    TeachingPopoverArrow,
    TeachingPopoverHeader,
    TeachingPopoverTitle,
    TeachingPopoverBody,
    TeachingPopoverFooter,
    TeachingPopoverClose,
  ],
  template: `
    <div uiPopover>
      <button uiPopoverTrigger type="button">Learn more</button>
      <div fluentTeachingPopoverSurface appearance="brand" size="large">
        <div fluentTeachingPopoverArrow></div>
        <div fluentTeachingPopoverHeader>Tip 1 of 3</div>
        <h2 fluentTeachingPopoverTitle>New keyboard shortcuts</h2>
        <p fluentTeachingPopoverBody>
          Press Ctrl+K anywhere to jump to commands.
        </p>
        <div fluentTeachingPopoverFooter layout="vertical">
          <button fluentTeachingPopoverClose type="button">Got it</button>
        </div>
      </div>
    </div>
  `,
})
class TestHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Angular TeachingPopover", () => {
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

    const surface = document.querySelector<HTMLElement>(
      '[data-fluent="teaching-popover-surface"]',
    );
    expect(surface).not.toBeNull();
    expect(surface?.getAttribute("data-appearance")).toBe("brand");
    expect(surface?.getAttribute("data-size")).toBe("large");
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-header"]'),
    ).not.toBeNull();
    expect(
      surface
        ?.querySelector('[data-fluent="teaching-popover-footer"]')
        ?.getAttribute("data-layout"),
    ).toBe("vertical");
    expect(
      surface?.querySelector('[data-fluent="teaching-popover-arrow"]'),
    ).not.toBeNull();

    const closeBtn = surface?.querySelector<HTMLButtonElement>(
      '[data-fluent="teaching-popover-close"]',
    );
    expect(closeBtn).not.toBeNull();
    must(closeBtn).click();
    fixture.detectChanges();

    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Learn more", action: "press" }],
    });
    fixture.detectChanges();
    expect(res.ok, res.error?.message).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});
