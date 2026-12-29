import { Directive, input } from "@angular/core";
import {
  TimeInput as UiTimeInput,
  TimeInputSegment as UiTimeInputSegment,
  createTimeInputController,
} from "@ui-sdk/angular/time-input";

export type TimePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TimePickerSize = "small" | "medium" | "large";

@Directive({
  selector: "[fluentTimePicker]",
  standalone: true,
  host: {
    "data-fluent": "time-picker",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class FluentTimePicker {
  readonly appearance = input<TimePickerAppearance>("outline");
  readonly size = input<TimePickerSize>("medium");
}

@Directive({
  selector: "[fluentTimePickerSegment]",
  standalone: true,
  hostDirectives: [{ directive: UiTimeInputSegment, inputs: ["segment"] }],
  host: {
    "data-fluent": "time-picker-segment",
  },
})
export class FluentTimePickerSegment {}

export {
  UiTimeInput as TimePicker,
  UiTimeInputSegment as TimePickerSegment,
  createTimeInputController,
};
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
export type { TimeInputValueChange } from "@ui-sdk/angular/time-input";
