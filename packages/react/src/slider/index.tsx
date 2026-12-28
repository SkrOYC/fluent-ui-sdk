import {
  Slider as UiSlider,
  SliderControl as UiSliderControl,
  SliderIndicator as UiSliderIndicator,
  SliderThumb as UiSliderThumb,
  SliderTrack as UiSliderTrack,
  SliderValue as UiSliderValue,
  createSliderController,
  type SliderOptions,
} from "@ui-sdk/react/slider";
import type { ComponentProps, JSX } from "react";

export type SliderSize = "small" | "medium";

type UiSliderBaseProps = Omit<ComponentProps<typeof UiSlider>, keyof SliderOptions<number | number[]>>;

export type SliderProps<Value extends number | number[] = number | number[]> =
  SliderOptions<Value> &
    UiSliderBaseProps & {
      size?: SliderSize;
    };

export function Slider<Value extends number | number[] = number | number[]>({
  size = "medium",
  ...props
}: SliderProps<Value>): JSX.Element {
  return <UiSlider data-fluent="slider" data-size={size} {...props} />;
}

export type SliderControlProps = ComponentProps<typeof UiSliderControl>;
export function SliderControl(props: SliderControlProps) {
  return <UiSliderControl data-fluent="slider-control" {...props} />;
}

export type SliderTrackProps = ComponentProps<typeof UiSliderTrack>;
export function SliderTrack(props: SliderTrackProps) {
  return <UiSliderTrack data-fluent="slider-track" {...props} />;
}

export type SliderIndicatorProps = ComponentProps<typeof UiSliderIndicator>;
export function SliderIndicator(props: SliderIndicatorProps) {
  return <UiSliderIndicator data-fluent="slider-indicator" {...props} />;
}

export type SliderThumbProps = ComponentProps<typeof UiSliderThumb>;
export function SliderThumb(props: SliderThumbProps) {
  return <UiSliderThumb data-fluent="slider-thumb" {...props} />;
}

export type SliderValueProps = ComponentProps<typeof UiSliderValue>;
export function SliderValue(props: SliderValueProps) {
  return <UiSliderValue data-fluent="slider-value" {...props} />;
}

export { createSliderController };
export type {
  NumberFormat,
  SliderApi,
  SliderChangeOptions,
  SliderController,
  SliderOptions,
  SliderPrimitive,
  SliderState,
  SliderThumbState,
  SliderValueChangeDetails,
  SliderValueChangeReason,
  SliderValueCommitDetails,
  SliderValueState,
} from "@ui-sdk/react/slider";
