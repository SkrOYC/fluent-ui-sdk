import { defineComponent, h, type PropType } from "vue";
import {
  Slider as UiSlider,
  SliderControl as UiSliderControl,
  SliderIndicator as UiSliderIndicator,
  SliderThumb as UiSliderThumb,
  SliderTrack as UiSliderTrack,
  SliderValue as UiSliderValue,
  createSliderController,
} from "@ui-sdk/vue/slider";

export type SliderSize = "small" | "medium";

export const Slider = defineComponent({
  name: "FluentSlider",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<SliderSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiSlider,
        {
          ...attrs,
          "data-fluent": "slider",
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const SliderControl = defineComponent({
  name: "FluentSliderControl",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiSliderControl, { ...attrs, "data-fluent": "slider-control" }, slots);
  },
});

export const SliderTrack = defineComponent({
  name: "FluentSliderTrack",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiSliderTrack, { ...attrs, "data-fluent": "slider-track" }, slots);
  },
});

export const SliderIndicator = defineComponent({
  name: "FluentSliderIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiSliderIndicator, { ...attrs, "data-fluent": "slider-indicator" }, slots);
  },
});

export const SliderThumb = defineComponent({
  name: "FluentSliderThumb",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiSliderThumb, { ...attrs, "data-fluent": "slider-thumb" }, slots);
  },
});

export const SliderValue = defineComponent({
  name: "FluentSliderValue",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiSliderValue, { ...attrs, "data-fluent": "slider-value" }, slots);
  },
});

export { createSliderController };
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
} from "@ui-sdk/vue/slider";
