import { Directive, input } from "@angular/core";
import {
  DatePicker as UiDatePicker,
  DatePickerClear as UiDatePickerClear,
  DatePickerContent as UiDatePickerContent,
  DatePickerHint as UiDatePickerHint,
  DatePickerInput as UiDatePickerInput,
  DatePickerPreset as UiDatePickerPreset,
  DatePickerTrigger as UiDatePickerTrigger,
  createDatePickerController,
} from "@ui-sdk/angular/date-picker";

export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DatePickerSize = "small" | "medium" | "large";

@Directive({
  selector: "[fluentDatePicker]",
  standalone: true,
  host: {
    "[attr.data-fluent]": "'date-picker'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class FluentDatePicker {
  readonly appearance = input<DatePickerAppearance>("outline");
  readonly size = input<DatePickerSize>("medium");
}

@Directive({
  selector: "[fluentDatePickerInput]",
  standalone: true,
  hostDirectives: [{ directive: UiDatePickerInput, inputs: ["end"] }],
  host: { "[attr.data-fluent]": "'date-picker-input'" },
})
export class DatePickerInput {}

@Directive({
  selector: "[fluentDatePickerTrigger]",
  standalone: true,
  hostDirectives: [{ directive: UiDatePickerTrigger }],
  host: { "[attr.data-fluent]": "'date-picker-trigger'" },
})
export class DatePickerTrigger {}

@Directive({
  selector: "[fluentDatePickerContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDatePickerContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "finalFocus",
        "keepMounted",
        "container",
        "uiDatePickerContent",
      ],
    },
  ],
  host: { "[attr.data-fluent]": "'date-picker-content'" },
})
export class DatePickerContent {}

@Directive({
  selector: "[fluentDatePickerHint]",
  standalone: true,
  hostDirectives: [{ directive: UiDatePickerHint }],
  host: { "[attr.data-fluent]": "'date-picker-hint'" },
})
export class DatePickerHint {}

@Directive({
  selector: "[fluentDatePickerClear]",
  standalone: true,
  hostDirectives: [{ directive: UiDatePickerClear }],
  host: { "[attr.data-fluent]": "'date-picker-clear'" },
})
export class DatePickerClear {}

@Directive({
  selector: "[fluentDatePickerPreset]",
  standalone: true,
  hostDirectives: [{ directive: UiDatePickerPreset, inputs: ["value"] }],
  host: { "[attr.data-fluent]": "'date-picker-preset'" },
})
export class DatePickerPreset {}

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
export { UiDatePicker as DatePicker, createDatePickerController };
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
  DatePickerMonthChange,
  DatePickerMonthChangeReason,
  DatePickerOpenChange,
  DatePickerOpenChangeReason,
  DatePickerOptions,
  DatePickerPresetProps,
  DatePickerPresetState,
  DatePickerPrimitive,
  DatePickerState,
  DatePickerTriggerState,
  DatePickerValue,
  DatePickerValueChange,
  DatePickerValueChangeReason,
  ISOMonth,
} from "@ui-sdk/angular/date-picker";
