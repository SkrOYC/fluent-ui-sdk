import {
  TimeInput as UiTimeInput,
  TimeInputSegment as UiTimeInputSegment,
  createTimeInputController,
} from "@ui-sdk/solid/time-input";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type TimePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TimePickerSize = "small" | "medium" | "large";

export type TimePickerProps = ComponentProps<typeof UiTimeInput> & {
  appearance?: TimePickerAppearance;
  size?: TimePickerSize;
};

export function TimePicker(props: TimePickerProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiTimeInput
      {...rest}
      data-fluent="time-picker"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type TimePickerSegmentProps = ComponentProps<typeof UiTimeInputSegment>;

export function TimePickerSegment(props: TimePickerSegmentProps): JSX.Element {
  return <UiTimeInputSegment {...props} data-fluent="time-picker-segment" />;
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
