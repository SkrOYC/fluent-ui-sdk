import {
  NumberInput as UiNumberInput,
  NumberInputControl as UiNumberInputControl,
  NumberInputDecrement as UiNumberInputDecrement,
  NumberInputGroup as UiNumberInputGroup,
  NumberInputIncrement as UiNumberInputIncrement,
  NumberInputScrubArea as UiNumberInputScrubArea,
  NumberInputScrubAreaCursor as UiNumberInputScrubAreaCursor,
  createNumberInputController,
} from "@ui-sdk/solid/number-input";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SpinButtonSize = "small" | "medium";

export type SpinButtonProps = ComponentProps<typeof UiNumberInput> & {
  appearance?: SpinButtonAppearance;
  size?: SpinButtonSize;
};

export function SpinButton(props: SpinButtonProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiNumberInput
      {...rest}
      data-fluent="spin-button"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type SpinButtonGroupProps = ComponentProps<typeof UiNumberInputGroup>;
export function SpinButtonGroup(props: SpinButtonGroupProps): JSX.Element {
  return <UiNumberInputGroup {...props} data-fluent="spin-button-group" />;
}

export type SpinButtonInputProps = ComponentProps<typeof UiNumberInputControl>;
export function SpinButtonInput(props: SpinButtonInputProps): JSX.Element {
  return <UiNumberInputControl {...props} data-fluent="spin-button-input" />;
}

export type SpinButtonIncrementProps = ComponentProps<typeof UiNumberInputIncrement>;
export function SpinButtonIncrement(props: SpinButtonIncrementProps): JSX.Element {
  return <UiNumberInputIncrement {...props} data-fluent="spin-button-increment" />;
}

export type SpinButtonDecrementProps = ComponentProps<typeof UiNumberInputDecrement>;
export function SpinButtonDecrement(props: SpinButtonDecrementProps): JSX.Element {
  return <UiNumberInputDecrement {...props} data-fluent="spin-button-decrement" />;
}

export type SpinButtonScrubAreaProps = ComponentProps<typeof UiNumberInputScrubArea>;
export function SpinButtonScrubArea(props: SpinButtonScrubAreaProps): JSX.Element {
  return <UiNumberInputScrubArea {...props} data-fluent="spin-button-scrub-area" />;
}

export type SpinButtonScrubAreaCursorProps = ComponentProps<typeof UiNumberInputScrubAreaCursor>;
export function SpinButtonScrubAreaCursor(props: SpinButtonScrubAreaCursorProps): JSX.Element {
  return <UiNumberInputScrubAreaCursor {...props} data-fluent="spin-button-scrub-area-cursor" />;
}

export { createNumberInputController as createSpinButtonController };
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
} from "@ui-sdk/solid/number-input";
