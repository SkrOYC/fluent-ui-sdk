"use client";

import {
  DatePicker as UiDatePicker,
  DatePickerClear as UiDatePickerClear,
  DatePickerContent as UiDatePickerContent,
  DatePickerHint as UiDatePickerHint,
  DatePickerInput as UiDatePickerInput,
  DatePickerPreset as UiDatePickerPreset,
  DatePickerTrigger as UiDatePickerTrigger,
  createDatePickerController,
} from "@ui-sdk/react/date-picker";
import type { ComponentProps } from "react";

export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DatePickerSize = "small" | "medium" | "large";

export type DatePickerProps = ComponentProps<typeof UiDatePicker> & {
  appearance?: DatePickerAppearance;
  size?: DatePickerSize;
};

export function DatePicker({
  appearance = "outline",
  size = "medium",
  ...props
}: DatePickerProps): React.JSX.Element {
  return (
    <UiDatePicker
      data-fluent="date-picker"
      data-appearance={appearance}
      data-size={size}
      {...props}
    />
  );
}

export type DatePickerInputProps = ComponentProps<typeof UiDatePickerInput>;
export function DatePickerInput(props: DatePickerInputProps): React.JSX.Element | null {
  return <UiDatePickerInput data-fluent="date-picker-input" {...props} />;
}

export type DatePickerTriggerProps = ComponentProps<typeof UiDatePickerTrigger>;
export function DatePickerTrigger(props: DatePickerTriggerProps): React.JSX.Element | null {
  return <UiDatePickerTrigger data-fluent="date-picker-trigger" {...props} />;
}

export type DatePickerContentProps = ComponentProps<typeof UiDatePickerContent>;
export function DatePickerContent(props: DatePickerContentProps): React.JSX.Element | null {
  return <UiDatePickerContent data-fluent="date-picker-content" {...props} />;
}

export type DatePickerHintProps = ComponentProps<typeof UiDatePickerHint>;
export function DatePickerHint(props: DatePickerHintProps): React.JSX.Element | null {
  return <UiDatePickerHint data-fluent="date-picker-hint" {...props} />;
}

export type DatePickerClearProps = ComponentProps<typeof UiDatePickerClear>;
export function DatePickerClear(props: DatePickerClearProps): React.JSX.Element | null {
  return <UiDatePickerClear data-fluent="date-picker-clear" {...props} />;
}

export type DatePickerPresetProps = ComponentProps<typeof UiDatePickerPreset>;
export function DatePickerPreset(props: DatePickerPresetProps): React.JSX.Element | null {
  return <UiDatePickerPreset data-fluent="date-picker-preset" {...props} />;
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
} from "@ui-sdk/react/date-picker";
