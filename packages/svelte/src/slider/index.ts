export { default as Slider, type SliderProps, type SliderSize } from "./Slider.svelte";
export { default as SliderControl, type SliderControlProps } from "./SliderControl.svelte";
export { default as SliderTrack, type SliderTrackProps } from "./SliderTrack.svelte";
export { default as SliderIndicator, type SliderIndicatorProps } from "./SliderIndicator.svelte";
export { default as SliderThumb, type SliderThumbProps } from "./SliderThumb.svelte";
export { default as SliderValue, type SliderValueProps } from "./SliderValue.svelte";

export { createSliderController } from "@ui-sdk/svelte/slider";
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
} from "@ui-sdk/svelte/slider";
