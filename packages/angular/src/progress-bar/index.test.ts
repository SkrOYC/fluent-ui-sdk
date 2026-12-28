import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import {
  ProgressBar,
  ProgressIndicator,
  ProgressTrack,
} from "../../dist/progress-bar/index.js";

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
          <div uiProgressTrack data-fluent="progress-bar-track">
            <div uiProgressIndicator data-fluent="progress-bar-indicator"></div>
          </div>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const barEl = fixture.nativeElement.querySelector('[data-fluent="progress-bar"]') as HTMLElement;
    expect(barEl.getAttribute("role")).toBe("progressbar");
    expect(barEl.getAttribute("aria-valuenow")).toBe("0.5");
    expect(barEl.dataset.shape).toBe("square");
    expect(barEl.dataset.thickness).toBe("large");
    expect(barEl.dataset.color).toBe("success");
  });
});
