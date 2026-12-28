import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { Divider } from "../../dist/divider/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Divider", () => {
  it("renders Fluent Divider in DOM with separator semantics and variants", () => {
    @Component({
      standalone: true,
      imports: [Divider],
      template: `
        <div
          fluentDivider
          orientation="vertical"
          appearance="brand"
          alignContent="start"
          [inset]="true"
        >
          Section
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const dividerEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="divider"]'),
      HTMLElement,
    );
    expect(dividerEl.getAttribute("role")).toBe("separator");
    expect(dividerEl.getAttribute("aria-orientation")).toBe("vertical");
    expect(dividerEl.dataset["appearance"]).toBe("brand");
    expect(dividerEl.dataset["alignContent"]).toBe("start");
    expect(dividerEl.dataset["inset"]).toBe("true");
    expect(dividerEl.textContent).toContain("Section");
  });
});
