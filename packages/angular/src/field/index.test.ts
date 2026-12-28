import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import { Field, FieldDescription, FieldError, FieldLabel } from "../../dist/field/index.js";
import { Input } from "../../dist/input/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular Field", () => {
  it("renders Fluent Field in DOM with label association, variants, and agent fill", async () => {
    @Component({
      standalone: true,
      imports: [Field, FieldLabel, FieldDescription, FieldError, Input],
      template: `
        <div
          fluentField
          orientation="horizontal"
          size="large"
          validationState="error"
          [invalid]="true"
        >
          <label uiFieldLabel>Work email</label>
          <input fluentInput />
          <span uiFieldDescription>Company domain</span>
          <span uiFieldError>Required</span>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const fieldEl = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="field"]'),
      HTMLElement,
    );
    const input = asInstance(fixture.nativeElement.querySelector("input"), HTMLInputElement);
    expect(fieldEl.dataset["orientation"]).toBe("horizontal");
    expect(fieldEl.dataset["size"]).toBe("large");
    expect(fieldEl.dataset["validationState"]).toBe("error");
    expect(input.getAttribute("aria-invalid")).toBe("true");

    const result = await agent.act({
      steps: [{ ref: "Work email", action: "setValue", args: ["ada@contoso.com"] }],
    });
    fixture.detectChanges();
    expect(result.ok, result.error?.message).toBe(true);
    expect(input.value).toBe("ada@contoso.com");
  });
});
