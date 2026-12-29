import "@ui-sdk/web/slider";
import { tagFluentParts } from "../internal/index.js";

export type SliderSize = "small" | "medium";

export function applyFluentSlider(
  el: HTMLElement,
  options: {
    size?: SliderSize;
  } = {},
): () => void {
  el.setAttribute("data-fluent", "slider");
  el.setAttribute("data-size", options.size ?? "medium");

  return tagFluentParts(el, [
    { selector: "ui-slider-control", fluent: "slider-control" },
    { selector: "ui-slider-track", fluent: "slider-track" },
    { selector: "ui-slider-indicator", fluent: "slider-indicator" },
    { selector: "ui-slider-thumb", fluent: "slider-thumb" },
    { selector: "ui-slider-value", fluent: "slider-value" },
  ]);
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
