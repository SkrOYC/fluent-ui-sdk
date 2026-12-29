import "@ui-sdk/web/number-input";
import { tagFluentParts } from "../internal/index.js";

export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SpinButtonSize = "small" | "medium";

export function applyFluentSpinButton(
  el: HTMLElement,
  options: {
    appearance?: SpinButtonAppearance;
    size?: SpinButtonSize;
  } = {},
): () => void {
  el.setAttribute("data-fluent", "spin-button");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");

  return tagFluentParts(el, [
    { selector: "ui-number-input-group", fluent: "spin-button-group" },
    { selector: "ui-number-input-control input", fluent: "spin-button-input" },
    { selector: "ui-number-input-increment button", fluent: "spin-button-increment" },
    { selector: "ui-number-input-decrement button", fluent: "spin-button-decrement" },
  ]);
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
