import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "../../dist/tooltip/index.js";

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
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipArrow,
    TooltipShortcut,
  ],
  template: `
    <div uiTooltip [delay]="0" shortcut="mod+s">
      <button uiTooltipTrigger type="button">Save</button>
      <div fluentTooltipContent appearance="inverted">
        <div fluentTooltipArrow></div>
        Save changes
        <span fluentTooltipShortcut></span>
      </div>
    </div>
  `,
})
class TestHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

function createMousePointerEnter(): PointerEvent {
  return new PointerEvent("pointerenter", {
    bubbles: true,
    pointerType: "mouse",
  });
}

describe("Angular Tooltip", () => {
  it("opens on hover, applies Fluent attributes, and closes on Escape", () => {
    TestBed.configureTestingModule({ imports: [TestHost] });
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      "button[uiTooltipTrigger]",
    ) as HTMLButtonElement;
    const content = document.querySelector<HTMLElement>(
      '[data-fluent="tooltip-content"]',
    );
    expect(content).not.toBeNull();
    expect(content?.getAttribute("role")).toBe("tooltip");
    expect(content?.getAttribute("data-appearance")).toBe("inverted");
    expect(content?.hasAttribute("data-open")).toBe(false);

    trigger.dispatchEvent(createMousePointerEnter());
    fixture.detectChanges();
    expect(content?.hasAttribute("data-open")).toBe(true);
    expect(
      content?.querySelector('[data-fluent="tooltip-arrow"]'),
    ).not.toBeNull();
    expect(
      content?.querySelector('[data-fluent="tooltip-shortcut"]'),
    ).not.toBeNull();

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    fixture.detectChanges();
    expect(content?.hasAttribute("data-open")).toBe(false);
  });
});
