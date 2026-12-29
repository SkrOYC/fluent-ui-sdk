import {
  Slider as UiSlider,
  SliderControl as UiSliderControl,
  SliderIndicator as UiSliderIndicator,
  SliderThumb as UiSliderThumb,
  SliderTrack as UiSliderTrack,
  SliderValue as UiSliderValue,
  createSliderController,
  type SliderOptions,
} from "@ui-sdk/solid/slider";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type SliderSize = "small" | "medium";

type UiSliderBaseProps = Omit<ComponentProps<typeof UiSlider>, keyof SliderOptions>;

export type SliderProps<Value extends number | number[] = number | number[]> =
  SliderOptions<Value> &
    UiSliderBaseProps & {
      size?: SliderSize;
    };

export function Slider<Value extends number | number[] = number | number[]>(
  props: SliderProps<Value>,
): JSX.Element {
  const rest = omit(props, "size");
  return <UiSlider {...rest} data-fluent="slider" data-size={props.size ?? "medium"} />;
}

export type SliderControlProps = ComponentProps<typeof UiSliderControl>;
export function SliderControl(props: SliderControlProps): JSX.Element {
  return <UiSliderControl {...props} data-fluent="slider-control" />;
}

export type SliderTrackProps = ComponentProps<typeof UiSliderTrack>;
export function SliderTrack(props: SliderTrackProps): JSX.Element {
  return <UiSliderTrack {...props} data-fluent="slider-track" />;
}

export type SliderIndicatorProps = ComponentProps<typeof UiSliderIndicator>;
export function SliderIndicator(props: SliderIndicatorProps): JSX.Element {
  return <UiSliderIndicator {...props} data-fluent="slider-indicator" />;
}

export type SliderThumbProps = ComponentProps<typeof UiSliderThumb>;
export function SliderThumb(props: SliderThumbProps): JSX.Element {
  return <UiSliderThumb {...props} data-fluent="slider-thumb" />;
}

export type SliderValueProps = ComponentProps<typeof UiSliderValue>;
export function SliderValue(props: SliderValueProps): JSX.Element {
  return <UiSliderValue {...props} data-fluent="slider-value" />;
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
} from "@ui-sdk/solid/slider";
