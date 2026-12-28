import { defineComponent, h } from "vue";
import {
  Calendar as UiCalendar,
  CalendarDay as UiCalendarDay,
  CalendarGrid as UiCalendarGrid,
  CalendarHeading as UiCalendarHeading,
  CalendarMonthSelect as UiCalendarMonthSelect,
  CalendarNext as UiCalendarNext,
  CalendarPrevious as UiCalendarPrevious,
  CalendarWeekday as UiCalendarWeekday,
  CalendarWeekdays as UiCalendarWeekdays,
  CalendarWeeks as UiCalendarWeeks,
  CalendarYearSelect as UiCalendarYearSelect,
  createCalendarController,
} from "@ui-sdk/vue/calendar";

export const Calendar = defineComponent({
  name: "FluentCalendar",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendar, { ...attrs, "data-fluent": "calendar" }, slots);
  },
});

export const CalendarHeading = defineComponent({
  name: "FluentCalendarHeading",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendarHeading, { ...attrs, "data-fluent": "calendar-heading" }, slots);
  },
});

export const CalendarMonthSelect = defineComponent({
  name: "FluentCalendarMonthSelect",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiCalendarMonthSelect, { ...attrs, "data-fluent": "calendar-month-select" }, slots);
  },
});

export const CalendarYearSelect = defineComponent({
  name: "FluentCalendarYearSelect",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiCalendarYearSelect, { ...attrs, "data-fluent": "calendar-year-select" }, slots);
  },
});

export const CalendarPrevious = defineComponent({
  name: "FluentCalendarPrevious",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendarPrevious, { ...attrs, "data-fluent": "calendar-previous" }, slots);
  },
});

export const CalendarNext = defineComponent({
  name: "FluentCalendarNext",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendarNext, { ...attrs, "data-fluent": "calendar-next" }, slots);
  },
});

export const CalendarGrid = defineComponent({
  name: "FluentCalendarGrid",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendarGrid, { ...attrs, "data-fluent": "calendar-grid" }, slots);
  },
});

export const CalendarWeekdays = defineComponent({
  name: "FluentCalendarWeekdays",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendarWeekdays, { ...attrs, "data-fluent": "calendar-weekdays" }, slots);
  },
});

export const CalendarWeekday = defineComponent({
  name: "FluentCalendarWeekday",
  inheritAttrs: false,
  props: {
    index: {
      type: Number,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiCalendarWeekday,
        { ...attrs, index: props.index, "data-fluent": "calendar-weekday" },
        slots,
      );
  },
});

export const CalendarWeeks = defineComponent({
  name: "FluentCalendarWeeks",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiCalendarWeeks, { ...attrs, "data-fluent": "calendar-weeks" }, slots);
  },
});

export const CalendarDay = defineComponent({
  name: "FluentCalendarDay",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(UiCalendarDay, { ...attrs, value: props.value, "data-fluent": "calendar-day" }, slots);
  },
});

export { createCalendarController };
export type {
  CalendarAnchorChangeReason,
  CalendarApi,
  CalendarChangeOptions,
  CalendarController,
  CalendarDayProps,
  CalendarDayState,
  CalendarFocusedChangeReason,
  CalendarGridCell,
  CalendarGridProps,
  CalendarGridState,
  CalendarHeadingState,
  CalendarMode,
  CalendarMonthChangeReason,
  CalendarOptions,
  CalendarPrimitive,
  CalendarSelectOption,
  CalendarSelectState,
  CalendarState,
  CalendarStepState,
  CalendarValue,
  CalendarValueChangeReason,
  CalendarWeekdayProps,
  CalendarWeekdayState,
  DateMatcher,
  DateMatchers,
  ISOMonth,
} from "@ui-sdk/vue/calendar";
