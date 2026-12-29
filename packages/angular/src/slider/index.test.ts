import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { createAgent } from "@ui-sdk/core/agent";
import { describe, expect, it } from "vitest";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "../../dist/slider/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

describe("@fluent-ui-sdk/angular/slider", () => {
  it("renders Fluent slider attributes and updates value via agent", async () => {
    @Component({
      standalone: true,
      imports: [Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb, SliderValue],
      template: `
        <div fluentSlider size="small" [defaultValue]="25" [min]="0" [max]="100" [step]="5">
          <div fluentSliderControl>
            <div fluentSliderTrack>
              <div fluentSliderIndicator></div>
              <div uiSliderThumb aria-label="Volume"></div>
            </div>
          </div>
          <output fluentSliderValue></output>
        </div>
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const root = asInstance(
      fixture.nativeElement.querySelector('[data-fluent="slider"]'),
      HTMLElement,
    );
    expect(root.getAttribute("data-size")).toBe("small");
    expect(root.querySelector('[data-fluent="slider-track"]')).not.toBeNull();
    expect(root.querySelector('[data-fluent="slider-indicator"]')).not.toBeNull();

    const input = asInstance(root.querySelector('input[type="range"]'), HTMLInputElement);
    expect(input.value).toBe("25");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Volume", action: "setValue", args: [60] }],
    });
    fixture.detectChanges();
    expect(res.ok).toBe(true);
    expect(input.value).toBe("60");
  });
});
