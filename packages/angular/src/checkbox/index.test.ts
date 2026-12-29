import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "../../dist/checkbox/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Checkbox", () => {
  it("renders Fluent Checkbox in DOM with variants, click toggle, and agent toggle", async () => {
    expect(CheckboxGroup).toBeTypeOf("function");

    @Component({
      standalone: true,
      imports: [Checkbox, CheckboxIndicator],
      template: `
        <button fluentCheckbox shape="circular" size="large" aria-label="Accept terms">
          <span uiCheckboxIndicator>✓</span>
        </button>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const checkbox = asInstance(
      fixture.nativeElement.querySelector('[role="checkbox"]'),
      HTMLButtonElement,
    );
    expect(checkbox.getAttribute("data-fluent")).toBe("checkbox");
    expect(checkbox.getAttribute("data-shape")).toBe("circular");
    expect(checkbox.getAttribute("data-size")).toBe("large");
    expect(checkbox.getAttribute("aria-checked")).toBe("false");

    checkbox.click();
    fixture.detectChanges();
    expect(checkbox.getAttribute("aria-checked")).toBe("true");

    const toggleResult = await agent.act({
      steps: [{ ref: "Accept terms", action: "toggle" }],
    });
    fixture.detectChanges();
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true);
    expect(checkbox.getAttribute("aria-checked")).toBe("false");
  });
});
