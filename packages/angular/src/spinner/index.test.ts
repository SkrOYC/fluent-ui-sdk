import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { Spinner, SpinnerLabel, SpinnerTrack } from "../../dist/spinner/index.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Spinner", () => {
  it("renders Fluent Spinner in DOM with progressbar role, linked label, and variants", () => {
    @Component({
      standalone: true,
      imports: [Spinner, SpinnerTrack, SpinnerLabel],
      template: `
        <div fluentSpinner appearance="inverted" size="large" labelPosition="below">
          <span fluentSpinnerTrack></span>
          <span fluentSpinnerLabel>Loading data</span>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const spinnerEl = fixture.nativeElement.querySelector('[data-fluent="spinner"]') as HTMLElement;
    const labelEl = spinnerEl.querySelector('[data-fluent="spinner-label"]') as HTMLElement;
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset.appearance).toBe("inverted");
    expect(spinnerEl.dataset.size).toBe("large");
    expect(spinnerEl.dataset.labelPosition).toBe("below");
  });
});
