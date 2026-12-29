import { omit, type ComponentProps } from "solid-js";
import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  createColorPickerController,
} from "@ui-sdk/solid/color-picker";
import { mergeClass } from "../internal/index.js";

export type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
export type SwatchPickerShape = "square" | "rounded" | "circular";
export type SwatchPickerLayout = "row" | "grid";

export type SwatchPickerProps = ComponentProps<typeof ColorPicker> & {
  size?: SwatchPickerSize;
  shape?: SwatchPickerShape;
  layout?: SwatchPickerLayout;
};

export function SwatchPicker(props: SwatchPickerProps) {
  const rest = omit(props, "size", "shape", "layout", "class");
  return (
    <ColorPicker
      {...rest}
      data-fluent="swatch-picker"
      data-size={props.size ?? "medium"}
      data-shape={props.shape ?? "rounded"}
      data-layout={props.layout ?? "row"}
      class={mergeClass("fluent-swatch-picker", props.class)}
    />
  );
}

export type SwatchPickerGroupProps = ComponentProps<typeof ColorPickerSwatches>;

export function SwatchPickerGroup(props: SwatchPickerGroupProps) {
  const rest = omit(props, "class");
  return (
    <ColorPickerSwatches
      {...rest}
      data-fluent="swatch-picker-group"
      class={mergeClass("fluent-swatch-picker-group", props.class)}
    />
  );
}

export type ColorSwatchProps = ComponentProps<typeof ColorPickerSwatchItem>;

export function ColorSwatch(props: ColorSwatchProps) {
  const rest = omit(props, "class");
  return (
    <ColorPickerSwatchItem
      {...rest}
      data-fluent="swatch-picker-swatch"
      class={mergeClass("fluent-color-swatch", props.class)}
    />
  );
}

export type SwatchPickerPreviewProps = ComponentProps<typeof ColorPickerSwatch>;

export function SwatchPickerPreview(props: SwatchPickerPreviewProps) {
  const rest = omit(props, "class");
  return (
    <ColorPickerSwatch
      {...rest}
      data-fluent="swatch-picker-preview"
      class={mergeClass("fluent-swatch-picker-preview", props.class)}
    />
  );
}

export type SwatchPickerInputProps = ComponentProps<typeof ColorPickerInput>;

export function SwatchPickerInput(props: SwatchPickerInputProps) {
  const rest = omit(props, "class");
  return (
    <ColorPickerInput
      {...rest}
      data-fluent="swatch-picker-input"
      class={mergeClass("fluent-swatch-picker-input", props.class)}
    />
  );
}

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
  ColorPickerValueChangeDetails,
  ColorPickerValueCommitDetails,
} from "@ui-sdk/solid/color-picker";
