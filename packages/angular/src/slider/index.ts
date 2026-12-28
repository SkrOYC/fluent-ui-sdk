import { Directive, input } from "@angular/core";
import {
  Slider as UiSlider,
  SliderControl as UiSliderControl,
  SliderIndicator as UiSliderIndicator,
  SliderThumb as UiSliderThumb,
  SliderTrack as UiSliderTrack,
  SliderValue as UiSliderValue,
  createSliderController,
} from "@ui-sdk/angular/slider";

export type SliderSize = "small" | "medium";

@Directive({
  selector: "[fluentSlider]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSlider,
      inputs: [
        "debug",
        "value",
        "defaultValue",
        "min",
        "max",
        "step",
        "largeStep",
        "minStepsBetweenThumbs",
        "orientation",
        "thumbAlignment",
        "disabled",
        "readOnly",
        "required",
        "name",
        "form",
        "format",
        "locale",
        "controller",
      ],
      outputs: ["valueChange", "beforeValueChange", "valueCommit"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'slider'",
    "[attr.data-size]": "size()",
  },
})
export class Slider {
  readonly size = input<SliderSize>("medium");
}

@Directive({
  selector: "[fluentSliderControl]",
  standalone: true,
  hostDirectives: [{ directive: UiSliderControl }],
  host: { "[attr.data-fluent]": "'slider-control'" },
})
export class SliderControl {}

@Directive({
  selector: "[fluentSliderTrack]",
  standalone: true,
  hostDirectives: [{ directive: UiSliderTrack }],
  host: { "[attr.data-fluent]": "'slider-track'" },
})
export class SliderTrack {}

@Directive({
  selector: "[fluentSliderIndicator]",
  standalone: true,
  hostDirectives: [{ directive: UiSliderIndicator }],
  host: { "[attr.data-fluent]": "'slider-indicator'" },
})
export class SliderIndicator {}

@Directive({
  selector: "[fluentSliderValue]",
  standalone: true,
  hostDirectives: [{ directive: UiSliderValue }],
  host: { "[attr.data-fluent]": "'slider-value'" },
})
export class SliderValue {}

export { UiSliderThumb as SliderThumb, createSliderController };
export type {
  NumberFormat,
  SliderApi,
  SliderChangeOptions,
  SliderController,
  SliderOptions,
  SliderPrimitive,
  SliderState,
  SliderThumbProps,
  SliderThumbState,
  SliderValueChange,
  SliderValueChangeDetails,
  SliderValueChangeReason,
  SliderValueCommit,
  SliderValueCommitDetails,
  SliderValueState,
} from "@ui-sdk/angular/slider";
