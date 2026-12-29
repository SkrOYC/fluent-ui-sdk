import "@ui-sdk/web/calendar";
import { tagFluentParts } from "../internal/index.js";

export function applyFluentCalendar(el: HTMLElement): () => void {
  el.setAttribute("data-fluent", "calendar");

  return tagFluentParts(el, [
    { selector: "ui-calendar-heading", fluent: "calendar-heading" },
    { selector: "ui-calendar-previous", fluent: "calendar-previous" },
    { selector: "ui-calendar-next", fluent: "calendar-next" },
    { selector: "ui-calendar-month-select", fluent: "calendar-month-select" },
    { selector: "ui-calendar-year-select", fluent: "calendar-year-select" },
    { selector: "ui-calendar-grid", fluent: "calendar-grid" },
    { selector: "ui-calendar-weekday", fluent: "calendar-weekday" },
    { selector: "ui-calendar-day", fluent: "calendar-day" },
  ]);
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
