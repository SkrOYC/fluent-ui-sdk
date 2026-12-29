import {
  DatePicker as UiDatePicker,
  DatePickerClear as UiDatePickerClear,
  DatePickerContent as UiDatePickerContent,
  DatePickerHint as UiDatePickerHint,
  DatePickerInput as UiDatePickerInput,
  DatePickerPreset as UiDatePickerPreset,
  DatePickerTrigger as UiDatePickerTrigger,
  createDatePickerController,
} from "@ui-sdk/solid/date-picker";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DatePickerSize = "small" | "medium" | "large";

export type DatePickerProps = ComponentProps<typeof UiDatePicker> & {
  appearance?: DatePickerAppearance;
  size?: DatePickerSize;
};

export function DatePicker(props: DatePickerProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiDatePicker
      {...rest}
      data-fluent="date-picker"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type DatePickerInputProps = ComponentProps<typeof UiDatePickerInput>;
export function DatePickerInput(props: DatePickerInputProps): JSX.Element {
  return <UiDatePickerInput {...props} data-fluent="date-picker-input" />;
}

export type DatePickerTriggerProps = ComponentProps<typeof UiDatePickerTrigger>;
export function DatePickerTrigger(props: DatePickerTriggerProps): JSX.Element {
  return <UiDatePickerTrigger {...props} data-fluent="date-picker-trigger" />;
}

export type DatePickerContentProps = ComponentProps<typeof UiDatePickerContent>;
export function DatePickerContent(props: DatePickerContentProps): JSX.Element {
  return <UiDatePickerContent {...props} data-fluent="date-picker-content" />;
}

export type DatePickerHintProps = ComponentProps<typeof UiDatePickerHint>;
export function DatePickerHint(props: DatePickerHintProps): JSX.Element {
  return <UiDatePickerHint {...props} data-fluent="date-picker-hint" />;
}

export type DatePickerClearProps = ComponentProps<typeof UiDatePickerClear>;
export function DatePickerClear(props: DatePickerClearProps): JSX.Element {
  return <UiDatePickerClear {...props} data-fluent="date-picker-clear" />;
}

export type DatePickerPresetProps = ComponentProps<typeof UiDatePickerPreset>;
export function DatePickerPreset(props: DatePickerPresetProps): JSX.Element {
  return <UiDatePickerPreset {...props} data-fluent="date-picker-preset" />;
}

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
  DatePickerContentState,
  DatePickerController,
  DatePickerDismissReason,
  DatePickerHintState,
  DatePickerInputState,
  DatePickerMode,
  DatePickerMonthChangeReason,
  DatePickerOpenChangeReason,
  DatePickerOptions,
  DatePickerPresetState,
  DatePickerPrimitive,
  DatePickerState,
  DatePickerTriggerState,
  DatePickerValue,
  DatePickerValueChangeReason,
  ISOMonth,
} from "@ui-sdk/solid/date-picker";
