"use client";

import {
  NumberInput as UiNumberInput,
  NumberInputControl as UiNumberInputControl,
  NumberInputDecrement as UiNumberInputDecrement,
  NumberInputGroup as UiNumberInputGroup,
  NumberInputIncrement as UiNumberInputIncrement,
  NumberInputScrubArea as UiNumberInputScrubArea,
  NumberInputScrubAreaCursor as UiNumberInputScrubAreaCursor,
  createNumberInputController,
} from "@ui-sdk/react/number-input";
import type { ComponentProps } from "react";

export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SpinButtonSize = "small" | "medium";

export type SpinButtonProps = ComponentProps<typeof UiNumberInput> & {
  appearance?: SpinButtonAppearance;
  size?: SpinButtonSize;
};

export function SpinButton({ appearance = "outline", size = "medium", ...props }: SpinButtonProps) {
  return (
    <UiNumberInput
      data-fluent="spin-button"
      data-appearance={appearance}
      data-size={size}
      {...props}
    />
  );
}

export type SpinButtonGroupProps = ComponentProps<typeof UiNumberInputGroup>;
export function SpinButtonGroup(props: SpinButtonGroupProps) {
  return <UiNumberInputGroup data-fluent="spin-button-group" {...props} />;
}

export type SpinButtonInputProps = ComponentProps<typeof UiNumberInputControl>;
export function SpinButtonInput(props: SpinButtonInputProps) {
  return <UiNumberInputControl data-fluent="spin-button-input" {...props} />;
}

export type SpinButtonIncrementProps = ComponentProps<typeof UiNumberInputIncrement>;
export function SpinButtonIncrement(props: SpinButtonIncrementProps) {
  return <UiNumberInputIncrement data-fluent="spin-button-increment" {...props} />;
}

export type SpinButtonDecrementProps = ComponentProps<typeof UiNumberInputDecrement>;
export function SpinButtonDecrement(props: SpinButtonDecrementProps) {
  return <UiNumberInputDecrement data-fluent="spin-button-decrement" {...props} />;
}

export type SpinButtonScrubAreaProps = ComponentProps<typeof UiNumberInputScrubArea>;
export function SpinButtonScrubArea(props: SpinButtonScrubAreaProps) {
  return <UiNumberInputScrubArea data-fluent="spin-button-scrub-area" {...props} />;
}

export type SpinButtonScrubAreaCursorProps = ComponentProps<typeof UiNumberInputScrubAreaCursor>;
export function SpinButtonScrubAreaCursor(props: SpinButtonScrubAreaCursorProps) {
  return <UiNumberInputScrubAreaCursor data-fluent="spin-button-scrub-area-cursor" {...props} />;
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
} from "@ui-sdk/react/number-input";
