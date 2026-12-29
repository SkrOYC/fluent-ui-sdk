"use client";

import {
  TimeInput as UiTimeInput,
  TimeInputSegment as UiTimeInputSegment,
  createTimeInputController,
} from "@ui-sdk/react/time-input";
import type { ComponentProps } from "react";

export type TimePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TimePickerSize = "small" | "medium" | "large";

export type TimePickerProps = ComponentProps<typeof UiTimeInput> & {
  appearance?: TimePickerAppearance;
  size?: TimePickerSize;
};

export function TimePicker({ appearance = "outline", size = "medium", ...rest }: TimePickerProps) {
  return (
    <UiTimeInput
      data-fluent="time-picker"
      data-appearance={appearance}
      data-size={size}
      {...rest}
    />
  );
}

export type TimePickerSegmentProps = ComponentProps<typeof UiTimeInputSegment>;

export function TimePickerSegment(props: TimePickerSegmentProps) {
  return <UiTimeInputSegment data-fluent="time-picker-segment" {...props} />;
}

export { createTimeInputController };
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
