import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../../dist/agent/index.js";
import { Radio, RadioGroup, RadioIndicator } from "../../dist/radio-group/index.js";
import { asInstance } from "../../test/dom.js";

declare global {
  var __UI_SDK_STRICT__: boolean | undefined;
}
globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("@fluent-ui-sdk/angular RadioGroup", () => {
  it("renders Fluent RadioGroup in DOM with variants, click selection, and agent select", async () => {
    @Component({
      standalone: true,
      imports: [RadioGroup, Radio, RadioIndicator],
      template: `
        <div fluentRadioGroup layout="horizontal" aria-label="Theme" defaultValue="light">
          <button type="button" fluentRadio value="light" aria-label="Light">
            <span uiRadioIndicator></span>
          </button>
          <button type="button" fluentRadio value="dark" aria-label="Dark">
            <span uiRadioIndicator></span>
          </button>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const agent = createAgent();

    const group = asInstance(
      fixture.nativeElement.querySelector("[data-fluent='radio-group']"),
      HTMLElement,
    );
    const radios = fixture.nativeElement.querySelectorAll("button[role='radio']");
    expect(group.dataset["layout"]).toBe("horizontal");
    expect(radios[0]?.getAttribute("aria-checked")).toBe("true");

    asInstance(radios[1], HTMLButtonElement).click();
    fixture.detectChanges();
    expect(radios[1]?.getAttribute("aria-checked")).toBe("true");

    const result = await agent.act({
      steps: [{ ref: "Theme", action: "setValue", args: ["light"] }],
    });
    fixture.detectChanges();
    expect(result.ok, result.error?.message).toBe(true);
    expect(radios[0]?.getAttribute("aria-checked")).toBe("true");
  });
});
