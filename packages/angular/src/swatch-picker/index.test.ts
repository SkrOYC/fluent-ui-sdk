import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  ColorSwatch,
  SwatchPicker,
  SwatchPickerGroup,
  SwatchPickerInput,
  SwatchPickerPreview,
} from "../../dist/swatch-picker/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [SwatchPicker, SwatchPickerGroup, ColorSwatch, SwatchPickerPreview, SwatchPickerInput],
  template: `
    <div
      fluentSwatchPicker
      aria-label="Theme color"
      defaultValue="#0f6cbd"
      size="large"
      shape="circular"
    >
      <div fluentSwatchPickerPreview></div>
      <div fluentSwatchPickerGroup>
        <button type="button" fluentColorSwatch value="#0f6cbd" aria-label="Blue"></button>
        <button type="button" fluentColorSwatch value="#c50f1f" aria-label="Red"></button>
        <button type="button" fluentColorSwatch value="#107c10" aria-label="Green"></button>
      </div>
      <input fluentSwatchPickerInput aria-label="Hex value" />
    </div>
  `,
})
class TestHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Fluent Angular SwatchPicker", () => {
  it("renders swatch group and selects a swatch on click", () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const root = asInstance(fixture.nativeElement.querySelector('[role="group"]'), HTMLElement);
    expect(root.classList.contains("fluent-swatch-picker")).toBe(true);
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-shape")).toBe("circular");

    const redSwatch = asInstance(
      fixture.nativeElement.querySelector('button[aria-label="Red"]'),
      HTMLButtonElement,
    );
    redSwatch.click();
    fixture.detectChanges();
    expect(redSwatch.hasAttribute("data-selected")).toBe(true);
  });

  it("supports agent setValue action", async () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const agent = createAgent();
    await agent.act({
      steps: [{ ref: "Theme color", action: "setValue", args: ["#107c10"] }],
    });
    fixture.detectChanges();

    const greenSwatch = asInstance(
      fixture.nativeElement.querySelector('button[aria-label="Green"]'),
      HTMLButtonElement,
    );
    expect(greenSwatch.hasAttribute("data-selected")).toBe(true);
  });
});
