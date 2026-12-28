import type { ComponentProps } from "solid-js";
import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  createColorPickerController,
} from "@ui-sdk/solid/color-picker";

export type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
export type SwatchPickerShape = "square" | "rounded" | "circular";
export type SwatchPickerLayout = "row" | "grid";

export type SwatchPickerProps = ComponentProps<typeof ColorPicker> & {
  size?: SwatchPickerSize;
  shape?: SwatchPickerShape;
  layout?: SwatchPickerLayout;
};

export function SwatchPicker(props: SwatchPickerProps) {
  return (
    <ColorPicker
      {...props}
      data-size={props.size ?? "medium"}
      data-shape={props.shape ?? "rounded"}
      data-layout={props.layout ?? "row"}
      class={props.class ? `fluent-swatch-picker ${props.class}` : "fluent-swatch-picker"}
    />
  );
}

export type SwatchPickerGroupProps = ComponentProps<typeof ColorPickerSwatches>;

export function SwatchPickerGroup(props: SwatchPickerGroupProps) {
  return (
    <ColorPickerSwatches
      {...props}
      class={
        props.class ? `fluent-swatch-picker-group ${props.class}` : "fluent-swatch-picker-group"
      }
    />
  );
}

export type ColorSwatchProps = ComponentProps<typeof ColorPickerSwatchItem>;

export function ColorSwatch(props: ColorSwatchProps) {
  return (
    <ColorPickerSwatchItem
      {...props}
      class={props.class ? `fluent-color-swatch ${props.class}` : "fluent-color-swatch"}
    />
  );
}

export type SwatchPickerPreviewProps = ComponentProps<typeof ColorPickerSwatch>;

export function SwatchPickerPreview(props: SwatchPickerPreviewProps) {
  return (
    <ColorPickerSwatch
      {...props}
      class={
        props.class ? `fluent-swatch-picker-preview ${props.class}` : "fluent-swatch-picker-preview"
      }
    />
  );
}

export type SwatchPickerInputProps = ComponentProps<typeof ColorPickerInput>;

export function SwatchPickerInput(props: SwatchPickerInputProps) {
  return (
    <ColorPickerInput
      {...props}
      class={
        props.class ? `fluent-swatch-picker-input ${props.class}` : "fluent-swatch-picker-input"
      }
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
