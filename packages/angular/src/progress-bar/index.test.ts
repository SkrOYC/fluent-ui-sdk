import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { ProgressBar, ProgressIndicator, ProgressTrack } from "../../dist/progress-bar/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular ProgressBar", () => {
  it("renders Fluent ProgressBar in DOM with progressbar semantics and variants", () => {
    @Component({
      standalone: true,
      imports: [ProgressBar, ProgressTrack, ProgressIndicator],
      template: `
        <div
          fluentProgressBar
          [value]="0.5"
          [max]="1"
          shape="square"
          thickness="large"
          color="success"
          aria-label="Upload progress"
        >
          <div fluentProgressTrack>
            <div fluentProgressIndicator></div>
          </div>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const barEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="progress-bar"]'),
      HTMLElement,
    );
    expect(barEl.getAttribute("role")).toBe("progressbar");
    expect(barEl.getAttribute("aria-valuenow")).toBe("0.5");
    expect(barEl.dataset["shape"]).toBe("square");
    expect(barEl.dataset["thickness"]).toBe("large");
    expect(barEl.dataset["color"]).toBe("success");
    expect(barEl.querySelector('[data-fluent="progress-bar-track"]')).not.toBeNull();
    expect(barEl.querySelector('[data-fluent="progress-bar-indicator"]')).not.toBeNull();
  });
});
