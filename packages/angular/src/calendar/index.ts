import { Directive } from "@angular/core";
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
} from "@ui-sdk/angular/calendar";

@Directive({
  selector: "[fluentCalendar]",
  standalone: true,
  host: {
    "[attr.data-fluent]": "'calendar'",
  },
})
export class FluentCalendar {}

@Directive({
  selector: "[fluentCalendarHeading]",
  standalone: true,
  hostDirectives: [{ directive: UiCalendarHeading }],
  host: { "[attr.data-fluent]": "'calendar-heading'" },
})
export class CalendarHeading {}

@Directive({
  selector: "[fluentCalendarPrevious]",
  standalone: true,
  hostDirectives: [{ directive: UiCalendarPrevious }],
  host: { "[attr.data-fluent]": "'calendar-previous'" },
})
export class CalendarPrevious {}

@Directive({
  selector: "[fluentCalendarNext]",
  standalone: true,
  hostDirectives: [{ directive: UiCalendarNext }],
  host: { "[attr.data-fluent]": "'calendar-next'" },
})
export class CalendarNext {}

@Directive({
  selector: "[fluentCalendarWeekday]",
  standalone: true,
  hostDirectives: [{ directive: UiCalendarWeekday, inputs: ["index"] }],
  host: { "[attr.data-fluent]": "'calendar-weekday'" },
})
export class CalendarWeekday {}

@Directive({
  selector: "[fluentCalendarDay]",
  standalone: true,
  hostDirectives: [{ directive: UiCalendarDay, inputs: ["value"] }],
  host: { "[attr.data-fluent]": "'calendar-day'" },
})
export class CalendarDay {}

export {
  UiCalendar as Calendar,
  UiCalendarGrid as CalendarGrid,
  UiCalendarMonthSelect as CalendarMonthSelect,
  UiCalendarWeekdays as CalendarWeekdays,
  UiCalendarWeeks as CalendarWeeks,
  UiCalendarYearSelect as CalendarYearSelect,
  createCalendarController,
};

export type {
  CalendarAnchorChange,
  CalendarAnchorChangeReason,
  CalendarApi,
  CalendarChangeOptions,
  CalendarController,
  CalendarDayProps,
  CalendarDayState,
  CalendarFocusedChange,
  CalendarFocusedChangeReason,
  CalendarGridCell,
  CalendarGridProps,
  CalendarGridState,
  CalendarHeadingState,
  CalendarMode,
  CalendarMonthChange,
  CalendarMonthChangeReason,
  CalendarOptions,
  CalendarPrimitive,
  CalendarSelectOption,
  CalendarSelectState,
  CalendarState,
  CalendarStepState,
  CalendarValue,
  CalendarValueChange,
  CalendarValueChangeReason,
  CalendarWeekdayProps,
  CalendarWeekdayState,
  DateMatcher,
  DateMatchers,
  ISOMonth,
} from "@ui-sdk/angular/calendar";
