import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "../../dist/button/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Button", () => {
  it("renders Fluent Button with variants and click handling", () => {
    @Component({
      standalone: true,
      imports: [Button],
      template: `
        <button
          fluentButton
          appearance="primary"
          size="large"
          shape="circular"
          (click)="saved = saved + 1"
        >
          Save document
        </button>
      `,
    })
    class Host {
      saved = 0;
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const button = asInstance(
      fixture.nativeElement.querySelector('button[data-fluent="button"]'),
      HTMLButtonElement,
    );
    expect(button.getAttribute("data-appearance")).toBe("primary");
    expect(button.getAttribute("data-size")).toBe("large");
    expect(button.getAttribute("data-shape")).toBe("circular");

    button.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.saved).toBe(1);
  });
});
