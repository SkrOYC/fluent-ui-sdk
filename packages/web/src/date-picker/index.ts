import "@ui-sdk/web/date-picker";

export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DatePickerSize = "small" | "medium" | "large";

export function applyFluentDatePicker(
  el: HTMLElement,
  options: {
    appearance?: DatePickerAppearance;
    size?: DatePickerSize;
  } = {},
): void {
  el.setAttribute("data-fluent", "date-picker");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");

  for (const input of el.querySelectorAll("ui-date-picker-input")) {
    input.setAttribute("data-fluent", "date-picker-input");
  }
  for (const trigger of el.querySelectorAll("ui-date-picker-trigger")) {
    trigger.setAttribute("data-fluent", "date-picker-trigger");
  }
  for (const content of el.querySelectorAll("ui-date-picker-content")) {
    content.setAttribute("data-fluent", "date-picker-content");
  }
  for (const hint of el.querySelectorAll("ui-date-picker-hint")) {
    hint.setAttribute("data-fluent", "date-picker-hint");
  }
  for (const clear of el.querySelectorAll("ui-date-picker-clear")) {
    clear.setAttribute("data-fluent", "date-picker-clear");
  }
  for (const preset of el.querySelectorAll("ui-date-picker-preset")) {
    preset.setAttribute("data-fluent", "date-picker-preset");
  }
}

export { createDatePickerController } from "@ui-sdk/core/date-picker";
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
  DatePickerEvents,
  DatePickerHintState,
  DatePickerInputProps,
  DatePickerInputState,
  DatePickerMode,
  DatePickerMonthChangeReason,
  DatePickerOpenChangeReason,
  DatePickerOptions,
  DatePickerPresetProps,
  DatePickerPresetState,
  DatePickerPrimitive,
  DatePickerState,
  DatePickerTriggerState,
  DatePickerValue,
  DatePickerValueChangeReason,
  ISOMonth,
  UiDatePickerElement,
} from "@ui-sdk/web/date-picker";
