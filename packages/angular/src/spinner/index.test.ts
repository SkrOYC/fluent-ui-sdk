import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import {
  Spinner,
  SpinnerLabel,
  SpinnerTrack,
  type SpinnerAppearance,
  type SpinnerSize,
} from "../../dist/spinner/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Spinner", () => {
  it("renders Fluent Spinner in DOM with progressbar role, linked label, and reactive variants", () => {
    @Component({
      standalone: true,
      imports: [Spinner, SpinnerTrack, SpinnerLabel],
      template: `
        <div fluentSpinner [appearance]="appearance()" [size]="size()" labelPosition="below">
          <span fluentSpinnerTrack></span>
          <span fluentSpinnerLabel>Loading data</span>
        </div>
      `,
    })
    class Host {
      appearance = signal<SpinnerAppearance>("inverted");
      size = signal<SpinnerSize>("large");
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const spinnerEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="spinner"]'),
      HTMLElement,
    );
    const labelEl = asInstance(
      spinnerEl.querySelector('[data-fluent="spinner-label"]'),
      HTMLElement,
    );
    expect(spinnerEl.getAttribute("role")).toBe("progressbar");
    expect(spinnerEl.getAttribute("aria-labelledby")).toBe(labelEl.id);
    expect(spinnerEl.dataset["appearance"]).toBe("inverted");
    expect(spinnerEl.dataset["size"]).toBe("large");
    expect(spinnerEl.dataset["labelPosition"]).toBe("below");

    fixture.componentInstance.appearance.set("primary");
    fixture.componentInstance.size.set("small");
    fixture.detectChanges();
    expect(spinnerEl.dataset["appearance"]).toBe("primary");
    expect(spinnerEl.dataset["size"]).toBe("small");
  });
});
