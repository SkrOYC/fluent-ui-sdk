import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import { DatePicker, FluentDatePicker } from "../../dist/date-picker/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/angular/date-picker", () => {
  it("renders Fluent date-picker attributes and updates date via agent", async () => {
    @Component({
      standalone: true,
      imports: [DatePicker, FluentDatePicker],
      template: `
        <div
          uiDatePicker
          fluentDatePicker
          aria-label="Start date"
          appearance="filled-darker"
          size="large"
          name="start"
          defaultValue="2026-10-10"
        ></div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="date-picker"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");

    const input = asInstance(root.querySelector("input:not([type='hidden'])"), HTMLInputElement);
    expect(input).not.toBeNull();
    const initialValue = input.value;
    expect(initialValue).toContain("10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Start date", action: "setValue", args: ["2026-10-20"] }],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(input.value).not.toBe(initialValue);
    expect(input.value).toContain("20");
  });
});
