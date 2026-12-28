import type { TimeInputSegmentData } from "@ui-sdk/core/time-input";
import {
  TimeInput as UiTimeInput,
  TimeInputSegment as UiTimeInputSegment,
  createTimeInputController,
} from "@ui-sdk/vue/time-input";
import { defineComponent, h, type PropType } from "vue";

export type TimePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TimePickerSize = "small" | "medium" | "large";

export const TimePicker = defineComponent({
  name: "FluentTimePicker",
  inheritAttrs: false,
  props: {
    appearance: { type: String as PropType<TimePickerAppearance>, default: "outline" },
    size: { type: String as PropType<TimePickerSize>, default: "medium" },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTimeInput,
        {
          ...attrs,
          "data-fluent": "time-picker",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const TimePickerSegment = defineComponent({
  name: "FluentTimePickerSegment",
  inheritAttrs: false,
  props: {
    segment: {
      type: Object as PropType<TimeInputSegmentData>,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTimeInputSegment,
        { ...attrs, segment: props.segment, "data-fluent": "time-picker-segment" },
        slots,
      );
  },
});

export { createTimeInputController };
export type {
  HourCycle,
  TimeInputApi,
  TimeInputChangeOptions,
  TimeInputController,
  TimeInputGranularity,
  TimeInputOptions,
  TimeInputPrimitive,
  TimeInputSegmentData,
  TimeInputSegmentProps,
  TimeInputSegmentState,
  TimeInputSegmentType,
  TimeInputState,
  TimeInputValueChangeReason,
} from "@ui-sdk/core/time-input";
