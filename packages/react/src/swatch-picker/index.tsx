import type { ComponentProps } from "react";
import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  createColorPickerController,
} from "@ui-sdk/react/color-picker";

export type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
export type SwatchPickerShape = "square" | "rounded" | "circular";
export type SwatchPickerLayout = "row" | "grid";

export interface SwatchPickerProps extends ComponentProps<typeof ColorPicker> {
  size?: SwatchPickerSize;
  shape?: SwatchPickerShape;
  layout?: SwatchPickerLayout;
}

export function SwatchPicker({
  size = "medium",
  shape = "rounded",
  layout = "row",
  className,
  ...props
}: SwatchPickerProps) {
  return (
    <ColorPicker
      {...props}
      data-size={size}
      data-shape={shape}
      data-layout={layout}
      className={className ? `fluent-swatch-picker ${className}` : "fluent-swatch-picker"}
    />
  );
}

export type SwatchPickerGroupProps = ComponentProps<typeof ColorPickerSwatches>;

export function SwatchPickerGroup({ className, ...props }: SwatchPickerGroupProps) {
  return (
    <ColorPickerSwatches
      {...props}
      className={
        className ? `fluent-swatch-picker-group ${className}` : "fluent-swatch-picker-group"
      }
    />
  );
}

export type ColorSwatchProps = ComponentProps<typeof ColorPickerSwatchItem>;

export function ColorSwatch({ className, ...props }: ColorSwatchProps) {
  return (
    <ColorPickerSwatchItem
      {...props}
      className={className ? `fluent-color-swatch ${className}` : "fluent-color-swatch"}
    />
  );
}

export type SwatchPickerPreviewProps = ComponentProps<typeof ColorPickerSwatch>;

export function SwatchPickerPreview({ className, ...props }: SwatchPickerPreviewProps) {
  return (
    <ColorPickerSwatch
      {...props}
      className={
        className ? `fluent-swatch-picker-preview ${className}` : "fluent-swatch-picker-preview"
      }
    />
  );
}

export type SwatchPickerInputProps = ComponentProps<typeof ColorPickerInput>;

export function SwatchPickerInput({ className, ...props }: SwatchPickerInputProps) {
  return (
    <ColorPickerInput
      {...props}
      className={
        className ? `fluent-swatch-picker-input ${className}` : "fluent-swatch-picker-input"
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
} from "@ui-sdk/react/color-picker";
