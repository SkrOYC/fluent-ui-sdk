import "@ui-sdk/web/slider";

export type SliderSize = "small" | "medium";

export function applyFluentSlider(
  el: HTMLElement,
  options: {
    size?: SliderSize;
  } = {},
): void {
  el.setAttribute("data-fluent", "slider");
  el.setAttribute("data-size", options.size ?? "medium");

  for (const control of el.querySelectorAll("ui-slider-control")) {
    control.setAttribute("data-fluent", "slider-control");
  }
  for (const track of el.querySelectorAll("ui-slider-track")) {
    track.setAttribute("data-fluent", "slider-track");
  }
  for (const indicator of el.querySelectorAll("ui-slider-indicator")) {
    indicator.setAttribute("data-fluent", "slider-indicator");
  }
  for (const thumb of el.querySelectorAll("ui-slider-thumb")) {
    thumb.setAttribute("data-fluent", "slider-thumb");
  }
  for (const value of el.querySelectorAll("ui-slider-value")) {
    value.setAttribute("data-fluent", "slider-value");
  }
}

export { createSliderController } from "@ui-sdk/core/slider";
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
  SliderValueChangeDetails,
  SliderValueChangeReason,
  SliderValueCommitDetails,
  SliderValueState,
  UiSliderElement,
} from "@ui-sdk/web/slider";
