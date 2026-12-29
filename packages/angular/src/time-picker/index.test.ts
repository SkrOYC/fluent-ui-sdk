import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import { FluentTimePicker, TimePicker } from "../../dist/time-picker/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

function readSegmentValues(root: HTMLElement): string[] {
  return Array.from(root.querySelectorAll("input:not([type='hidden'])")).map(
    (el) => asInstance(el, HTMLInputElement).value,
  );
}

describe("@fluent-ui-sdk/angular/time-picker", () => {
  it("renders Fluent time-picker attributes and updates time via agent", async () => {
    @Component({
      standalone: true,
      imports: [TimePicker, FluentTimePicker],
      template: `
        <div
          uiTimeInput
          fluentTimePicker
          aria-label="Meeting time"
          appearance="filled-darker"
          size="large"
          name="meeting"
          defaultValue="09:30"
        ></div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="time-picker"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(readSegmentValues(root)).toContain("30");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Meeting time", action: "setValue", args: ["14:45"] }],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(readSegmentValues(root)).toContain("45");
  });
});
