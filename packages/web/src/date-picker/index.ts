import "@ui-sdk/web/date-picker";
import { tagFluentParts } from "../internal/index.js";

export type DatePickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DatePickerSize = "small" | "medium" | "large";

export function applyFluentDatePicker(
  el: HTMLElement,
  options: {
    appearance?: DatePickerAppearance;
    size?: DatePickerSize;
  } = {},
): () => void {
  el.setAttribute("data-fluent", "date-picker");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");

  return tagFluentParts(el, [
    { selector: "ui-date-picker-input", fluent: "date-picker-input" },
    { selector: "ui-date-picker-trigger", fluent: "date-picker-trigger" },
    { selector: "ui-date-picker-content", fluent: "date-picker-content" },
    { selector: "ui-date-picker-hint", fluent: "date-picker-hint" },
    { selector: "ui-date-picker-clear", fluent: "date-picker-clear" },
    { selector: "ui-date-picker-preset", fluent: "date-picker-preset" },
  ]);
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
