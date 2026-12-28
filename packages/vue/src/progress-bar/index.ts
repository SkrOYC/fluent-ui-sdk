import { defineComponent, h, type PropType } from "vue";
import {
  Progress as UiProgress,
  ProgressIndicator as UiProgressIndicator,
  ProgressLabel as UiProgressLabel,
  ProgressTrack as UiProgressTrack,
  ProgressValue as UiProgressValue,
} from "@ui-sdk/vue/progress";

export type ProgressBarShape = "rounded" | "square";
export type ProgressBarThickness = "medium" | "large";
export type ProgressBarColor = "brand" | "success" | "warning" | "error";

export const ProgressTrack = defineComponent({
  name: "FluentProgressTrack",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiProgressTrack, { ...attrs, "data-fluent": "progress-bar-track" }, slots);
  },
});

export const ProgressIndicator = defineComponent({
  name: "FluentProgressIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiProgressIndicator, { ...attrs, "data-fluent": "progress-bar-indicator" }, slots);
  },
});

export const ProgressLabel = defineComponent({
  name: "FluentProgressLabel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiProgressLabel, { ...attrs, "data-fluent": "progress-bar-label" }, slots);
  },
});

export const ProgressValue = defineComponent({
  name: "FluentProgressValue",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiProgressValue, { ...attrs, "data-fluent": "progress-bar-value" }, slots);
  },
});

export const ProgressBar = defineComponent({
  name: "FluentProgressBar",
  inheritAttrs: false,
  props: {
    shape: {
      type: String as PropType<ProgressBarShape>,
      default: "rounded",
    },
    thickness: {
      type: String as PropType<ProgressBarThickness>,
      default: "medium",
    },
    color: {
      type: String as PropType<ProgressBarColor>,
      default: "brand",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiProgress,
        {
          ...attrs,
          "data-fluent": "progress-bar",
          "data-shape": props.shape,
          "data-thickness": props.thickness,
          "data-color": props.color,
        },
        slots.default
          ? slots
          : {
              default: () => h(ProgressTrack, null, () => h(ProgressIndicator)),
            },
      );
  },
});

export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
} from "@ui-sdk/vue/progress";
