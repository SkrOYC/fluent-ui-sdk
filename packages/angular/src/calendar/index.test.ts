import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import { Calendar, FluentCalendar } from "../../dist/calendar/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/angular/calendar", () => {
  it("renders Fluent calendar attributes and selects a date via agent", async () => {
    @Component({
      standalone: true,
      imports: [Calendar, FluentCalendar],
      template: `
        <div
          uiCalendar
          fluentCalendar
          aria-label="Booking date"
          defaultMonth="2026-10"
          defaultValue="2026-10-10"
        ></div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="calendar"]'),
      HTMLElement,
    );
    expect(root).not.toBeNull();
    expect(root.querySelector('[data-value="2026-10-10"][data-selected]')).not.toBeNull();

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Booking date", action: "setValue", args: ["2026-10-15"] }],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(root.querySelector('[data-value="2026-10-15"][data-selected]')).not.toBeNull();
  });
});
