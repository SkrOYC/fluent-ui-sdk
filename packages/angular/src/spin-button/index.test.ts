import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import {
  SpinButton,
  SpinButtonDecrement,
  SpinButtonGroup,
  SpinButtonIncrement,
  SpinButtonInput,
} from "../../dist/spin-button/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/angular/spin-button", () => {
  it("renders Fluent spin-button attributes and updates value via agent", async () => {
    @Component({
      standalone: true,
      imports: [
        SpinButton,
        SpinButtonGroup,
        SpinButtonInput,
        SpinButtonIncrement,
        SpinButtonDecrement,
      ],
      template: `
        <div
          fluentSpinButton
          appearance="filled-darker"
          size="small"
          [defaultValue]="10"
          [min]="0"
          [max]="100"
          [step]="2"
        >
          <div fluentSpinButtonGroup>
            <input fluentSpinButtonInput aria-label="Quantity" />
            <button fluentSpinButtonIncrement type="button">+</button>
            <button fluentSpinButtonDecrement type="button">-</button>
          </div>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="spin-button"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("small");

    const input = asInstance(
      root.querySelector('input[data-fluent="spin-button-input"]'),
      HTMLInputElement,
    );
    expect(input.value).toBe("10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [
        { ref: "Quantity", action: "increment" },
        { ref: "Quantity", action: "setValue", args: [24] },
      ],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(input.value).toBe("24");
  });
});
