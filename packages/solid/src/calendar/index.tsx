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
} from "@ui-sdk/solid/calendar";
import type { JSX } from "@solidjs/web";
import type { ComponentProps } from "solid-js";

export type CalendarProps = ComponentProps<typeof UiCalendar>;
export function Calendar(props: CalendarProps): JSX.Element {
  return <UiCalendar {...props} data-fluent="calendar" />;
}

export type CalendarHeadingProps = ComponentProps<typeof UiCalendarHeading>;
export function CalendarHeading(props: CalendarHeadingProps): JSX.Element {
  return <UiCalendarHeading {...props} data-fluent="calendar-heading" />;
}

export type CalendarMonthSelectProps = ComponentProps<typeof UiCalendarMonthSelect>;
export function CalendarMonthSelect(props: CalendarMonthSelectProps): JSX.Element {
  return <UiCalendarMonthSelect {...props} data-fluent="calendar-month-select" />;
}

export type CalendarYearSelectProps = ComponentProps<typeof UiCalendarYearSelect>;
export function CalendarYearSelect(props: CalendarYearSelectProps): JSX.Element {
  return <UiCalendarYearSelect {...props} data-fluent="calendar-year-select" />;
}

export type CalendarPreviousProps = ComponentProps<typeof UiCalendarPrevious>;
export function CalendarPrevious(props: CalendarPreviousProps): JSX.Element {
  return <UiCalendarPrevious {...props} data-fluent="calendar-previous" />;
}

export type CalendarNextProps = ComponentProps<typeof UiCalendarNext>;
export function CalendarNext(props: CalendarNextProps): JSX.Element {
  return <UiCalendarNext {...props} data-fluent="calendar-next" />;
}

export type CalendarGridProps = ComponentProps<typeof UiCalendarGrid>;
export function CalendarGrid(props: CalendarGridProps): JSX.Element {
  return <UiCalendarGrid {...props} data-fluent="calendar-grid" />;
}

export type CalendarWeekdaysProps = ComponentProps<typeof UiCalendarWeekdays>;
export function CalendarWeekdays(props: CalendarWeekdaysProps): JSX.Element {
  return <UiCalendarWeekdays {...props} data-fluent="calendar-weekdays" />;
}

export type CalendarWeekdayProps = ComponentProps<typeof UiCalendarWeekday>;
export function CalendarWeekday(props: CalendarWeekdayProps): JSX.Element {
  return <UiCalendarWeekday {...props} data-fluent="calendar-weekday" />;
}

export type CalendarWeeksProps = ComponentProps<typeof UiCalendarWeeks>;
export function CalendarWeeks(props: CalendarWeeksProps): JSX.Element {
  return <UiCalendarWeeks {...props} data-fluent="calendar-weeks" />;
}

export type CalendarDayProps = ComponentProps<typeof UiCalendarDay>;
export function CalendarDay(props: CalendarDayProps): JSX.Element {
  return <UiCalendarDay {...props} data-fluent="calendar-day" />;
}

export { createCalendarController };
export type {
  CalendarAnchorChangeReason,
  CalendarApi,
  CalendarChangeOptions,
  CalendarController,
  CalendarDayState,
  CalendarFocusedChangeReason,
  CalendarGridCell,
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
  CalendarWeekdayState,
  DateMatcher,
  DateMatchers,
  ISOMonth,
} from "@ui-sdk/solid/calendar";
