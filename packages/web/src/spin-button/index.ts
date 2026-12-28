import "@ui-sdk/web/number-input";

export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SpinButtonSize = "small" | "medium";

export function applyFluentSpinButton(
  el: HTMLElement,
  options: {
    appearance?: SpinButtonAppearance;
    size?: SpinButtonSize;
  } = {},
): void {
  el.setAttribute("data-fluent", "spin-button");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");

  for (const group of el.querySelectorAll("ui-number-input-group")) {
    group.setAttribute("data-fluent", "spin-button-group");
  }
  for (const input of el.querySelectorAll("ui-number-input-control input")) {
    input.setAttribute("data-fluent", "spin-button-input");
  }
  for (const inc of el.querySelectorAll("ui-number-input-increment button")) {
    inc.setAttribute("data-fluent", "spin-button-increment");
  }
  for (const dec of el.querySelectorAll("ui-number-input-decrement button")) {
    dec.setAttribute("data-fluent", "spin-button-decrement");
  }
}

export { createNumberInputController as createSpinButtonController } from "@ui-sdk/core/number-input";
export type {
  NumberInputApi,
  NumberInputButtonProps,
  NumberInputButtonState,
  NumberInputChangeOptions,
  NumberInputController,
  NumberInputOptions,
  NumberInputPrimitive,
  NumberInputScrubAreaProps,
  NumberInputState,
  NumberInputValueChangeReason,
  UiNumberInputElement,
} from "@ui-sdk/web/number-input";
