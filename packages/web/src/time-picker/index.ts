import "@ui-sdk/web/time-input";
export { createTimeInputController } from "@ui-sdk/web/time-input";

export type TimePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TimePickerSize = "small" | "medium" | "large";

export interface FluentTimePickerOptions {
  appearance?: TimePickerAppearance;
  size?: TimePickerSize;
}

export function applyFluentTimePicker(
  element: HTMLElement,
  options: FluentTimePickerOptions = {},
): void {
  element.setAttribute("data-fluent", "time-picker");
  element.setAttribute("data-appearance", options.appearance ?? "outline");
  element.setAttribute("data-size", options.size ?? "medium");
}

export function applyFluentTimePickerSegment(element: HTMLElement): void {
  element.setAttribute("data-fluent", "time-picker-segment");
}
