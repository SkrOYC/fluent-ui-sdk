import "@ui-sdk/web/calendar";

export function applyFluentCalendar(el: HTMLElement): void {
  el.setAttribute("data-fluent", "calendar");

  for (const heading of el.querySelectorAll("ui-calendar-heading")) {
    heading.setAttribute("data-fluent", "calendar-heading");
  }
  for (const prev of el.querySelectorAll("ui-calendar-previous")) {
    prev.setAttribute("data-fluent", "calendar-previous");
  }
  for (const next of el.querySelectorAll("ui-calendar-next")) {
    next.setAttribute("data-fluent", "calendar-next");
  }
  for (const monthSelect of el.querySelectorAll("ui-calendar-month-select")) {
    monthSelect.setAttribute("data-fluent", "calendar-month-select");
  }
  for (const yearSelect of el.querySelectorAll("ui-calendar-year-select")) {
    yearSelect.setAttribute("data-fluent", "calendar-year-select");
  }
  for (const grid of el.querySelectorAll("ui-calendar-grid")) {
    grid.setAttribute("data-fluent", "calendar-grid");
  }
  for (const weekday of el.querySelectorAll("ui-calendar-weekday")) {
    weekday.setAttribute("data-fluent", "calendar-weekday");
  }
  for (const day of el.querySelectorAll("ui-calendar-day")) {
    day.setAttribute("data-fluent", "calendar-day");
  }
}

export { createCalendarController } from "@ui-sdk/core/calendar";
export type {
  CalendarAnchorChangeReason,
  CalendarApi,
  CalendarChangeOptions,
  CalendarController,
  CalendarDayProps,
  CalendarDayState,
  CalendarEvents,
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
  UiCalendarElement,
} from "@ui-sdk/web/calendar";
