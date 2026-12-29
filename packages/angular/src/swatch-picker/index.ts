import { Directive, input } from "@angular/core";
import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  createColorPickerController,
} from "@ui-sdk/angular/color-picker";

export type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
export type SwatchPickerShape = "square" | "rounded" | "circular";
export type SwatchPickerLayout = "row" | "grid";

@Directive({
  selector: "[fluentSwatchPicker]",
  exportAs: "fluentSwatchPicker",
  standalone: true,
  hostDirectives: [
    {
      directive: ColorPicker,
      inputs: [
        "debug",
        "value",
        "defaultValue",
        "space",
        "format",
        "gamut",
        "disabled",
        "readOnly",
        "required",
        "name",
        "form",
        "controller",
      ],
      outputs: ["valueChange", "beforeValueChange", "valueCommit"],
    },
  ],
  host: {
    "data-fluent": "swatch-picker",
    class: "fluent-swatch-picker",
    "[attr.data-size]": "size()",
    "[attr.data-shape]": "shape()",
    "[attr.data-layout]": "layout()",
  },
})
export class SwatchPicker {
  readonly size = input<SwatchPickerSize>("medium");
  readonly shape = input<SwatchPickerShape>("rounded");
  readonly layout = input<SwatchPickerLayout>("row");
}

@Directive({
  selector: "[fluentSwatchPickerGroup]",
  exportAs: "fluentSwatchPickerGroup",
  standalone: true,
  hostDirectives: [ColorPickerSwatches],
  host: {
    "data-fluent": "swatch-picker-group",
    class: "fluent-swatch-picker-group",
  },
})
export class SwatchPickerGroup {}

@Directive({
  selector: "[fluentColorSwatch]",
  exportAs: "fluentColorSwatch",
  standalone: true,
  hostDirectives: [
    {
      directive: ColorPickerSwatchItem,
      inputs: ["value"],
    },
  ],
  host: {
    "data-fluent": "swatch-picker-swatch",
    class: "fluent-color-swatch",
  },
})
export class ColorSwatch {}

@Directive({
  selector: "[fluentSwatchPickerPreview]",
  exportAs: "fluentSwatchPickerPreview",
  standalone: true,
  hostDirectives: [ColorPickerSwatch],
  host: {
    "data-fluent": "swatch-picker-preview",
    class: "fluent-swatch-picker-preview",
  },
})
export class SwatchPickerPreview {}

@Directive({
  selector: "[fluentSwatchPickerInput]",
  exportAs: "fluentSwatchPickerInput",
  standalone: true,
  hostDirectives: [ColorPickerInput],
  host: {
    "data-fluent": "swatch-picker-input",
    class: "fluent-swatch-picker-input",
  },
})
export class SwatchPickerInput {}

export { createColorPickerController as createSwatchPickerController };
export type {
  Color,
  ColorChannel,
  ColorFormat,
  ColorGamut,
  ColorPickerApi,
  ColorPickerController,
  ColorPickerOptions,
  ColorPickerSpace,
  ColorPickerState,
  ColorPickerSwatchItemProps,
  ColorPickerSwatchItemState,
  ColorPickerValueChange,
  ColorPickerValueCommit,
} from "@ui-sdk/angular/color-picker";
