"use client";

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
} from "@ui-sdk/react/calendar";
import type { ComponentProps } from "react";

export type CalendarProps = ComponentProps<typeof UiCalendar>;

export function Calendar(props: CalendarProps): React.JSX.Element {
  return <UiCalendar data-fluent="calendar" {...props} />;
}

export type CalendarHeadingProps = ComponentProps<typeof UiCalendarHeading>;
export function CalendarHeading(props: CalendarHeadingProps): React.JSX.Element | null {
  return <UiCalendarHeading data-fluent="calendar-heading" {...props} />;
}

export type CalendarMonthSelectProps = ComponentProps<typeof UiCalendarMonthSelect>;
export function CalendarMonthSelect(props: CalendarMonthSelectProps): React.JSX.Element | null {
  return <UiCalendarMonthSelect data-fluent="calendar-month-select" {...props} />;
}

export type CalendarYearSelectProps = ComponentProps<typeof UiCalendarYearSelect>;
export function CalendarYearSelect(props: CalendarYearSelectProps): React.JSX.Element | null {
  return <UiCalendarYearSelect data-fluent="calendar-year-select" {...props} />;
}

export type CalendarPreviousProps = ComponentProps<typeof UiCalendarPrevious>;
export function CalendarPrevious(props: CalendarPreviousProps): React.JSX.Element | null {
  return <UiCalendarPrevious data-fluent="calendar-previous" {...props} />;
}

export type CalendarNextProps = ComponentProps<typeof UiCalendarNext>;
export function CalendarNext(props: CalendarNextProps): React.JSX.Element | null {
  return <UiCalendarNext data-fluent="calendar-next" {...props} />;
}

export type CalendarGridProps = ComponentProps<typeof UiCalendarGrid>;
export function CalendarGrid(props: CalendarGridProps): React.JSX.Element | null {
  return <UiCalendarGrid data-fluent="calendar-grid" {...props} />;
}

export type CalendarWeekdaysProps = ComponentProps<typeof UiCalendarWeekdays>;
export function CalendarWeekdays(props: CalendarWeekdaysProps): React.JSX.Element {
  return <UiCalendarWeekdays data-fluent="calendar-weekdays" {...props} />;
}

export type CalendarWeekdayProps = ComponentProps<typeof UiCalendarWeekday>;
export function CalendarWeekday(props: CalendarWeekdayProps): React.JSX.Element | null {
  return <UiCalendarWeekday data-fluent="calendar-weekday" {...props} />;
}

export type CalendarWeeksProps = ComponentProps<typeof UiCalendarWeeks>;
export function CalendarWeeks(props: CalendarWeeksProps): React.JSX.Element {
  return <UiCalendarWeeks data-fluent="calendar-weeks" {...props} />;
}

export type CalendarDayProps = ComponentProps<typeof UiCalendarDay>;
export function CalendarDay(props: CalendarDayProps): React.JSX.Element | null {
  return <UiCalendarDay data-fluent="calendar-day" {...props} />;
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
} from "@ui-sdk/react/calendar";
