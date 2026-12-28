import { defineComponent, h, type PropType } from "vue";
import {
  DatePicker as UiDatePicker,
  DatePickerClear as UiDatePickerClear,
  DatePickerContent as UiDatePickerContent,
  DatePickerHint as UiDatePickerHint,
  DatePickerInput as UiDatePickerInput,
  DatePickerPreset as UiDatePickerPreset,
  DatePickerTrigger as UiDatePickerTrigger,
  createDatePickerController,
} from "@ui-sdk/vue/date-picker";
import type { DatePickerValue } from "@ui-sdk/vue/date-picker";

export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DatePickerSize = "small" | "medium" | "large";

export const DatePicker = defineComponent({
  name: "FluentDatePicker",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<DatePickerAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<DatePickerSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiDatePicker,
        {
          ...attrs,
          "data-fluent": "date-picker",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const DatePickerInput = defineComponent({
  name: "FluentDatePickerInput",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiDatePickerInput, { ...attrs, "data-fluent": "date-picker-input" }, slots);
  },
});

export const DatePickerTrigger = defineComponent({
  name: "FluentDatePickerTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiDatePickerTrigger, { ...attrs, "data-fluent": "date-picker-trigger" }, slots);
  },
});

export const DatePickerContent = defineComponent({
  name: "FluentDatePickerContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiDatePickerContent, { ...attrs, "data-fluent": "date-picker-content" }, slots);
  },
});

export const DatePickerHint = defineComponent({
  name: "FluentDatePickerHint",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiDatePickerHint, { ...attrs, "data-fluent": "date-picker-hint" }, slots);
  },
});

export const DatePickerClear = defineComponent({
  name: "FluentDatePickerClear",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiDatePickerClear, { ...attrs, "data-fluent": "date-picker-clear" }, slots);
  },
});

export const DatePickerPreset = defineComponent({
  name: "FluentDatePickerPreset",
  inheritAttrs: false,
  props: {
    value: {
      type: [String, Array] as PropType<DatePickerValue>,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiDatePickerPreset,
        { ...attrs, value: props.value, "data-fluent": "date-picker-preset" },
        slots,
      );
  },
});

export {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
} from "../calendar/index.js";
export { createDatePickerController };
export type {
  DateMatcher,
  DateMatchers,
  DatePickerApi,
  DatePickerChangeOptions,
  DatePickerClearState,
  DatePickerContentProps,
  DatePickerContentState,
  DatePickerController,
  DatePickerDismissReason,
  DatePickerHintState,
  DatePickerInputProps,
  DatePickerInputState,
  DatePickerMode,
  DatePickerMonthChangeReason,
  DatePickerOpenChangeReason,
  DatePickerOptions,
  DatePickerPresetProps,
  DatePickerPresetState,
  DatePickerPrimitive,
  DatePickerState,
  DatePickerTriggerState,
  DatePickerValue,
  DatePickerValueChangeReason,
  ISOMonth,
} from "@ui-sdk/vue/date-picker";
