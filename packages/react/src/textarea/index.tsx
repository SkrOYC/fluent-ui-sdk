"use client";

import { Textarea as UiTextarea, createInputController } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import type {
  InputController,
  TextareaOptions,
  TextareaPrimitive,
  TextareaProps as UiTextareaProps,
  TextareaState,
  TextareaSubmitDetails,
} from "@ui-sdk/react/textarea";

export type TextareaAppearance =
  | "outline"
  | "filled-darker"
  | "filled-lighter"
  | "filled-darker-shadow"
  | "filled-lighter-shadow";
export type TextareaSize = "small" | "medium" | "large";
export type TextareaResize = "none" | "horizontal" | "vertical" | "both";

export type TextareaProps = ComponentProps<typeof UiTextarea> & {
  appearance?: TextareaAppearance;
  size?: TextareaSize;
  resize?: TextareaResize;
};

export function Textarea({
  appearance = "outline",
  size = "medium",
  resize = "none",
  ...props
}: TextareaProps) {
  return (
    <UiTextarea
      data-fluent="textarea"
      data-appearance={appearance}
      data-size={size}
      data-resize={resize}
      {...props}
    />
  );
}

export { createInputController };
export type {
  InputController,
  TextareaOptions,
  TextareaPrimitive,
  UiTextareaProps,
  TextareaState,
  TextareaSubmitDetails,
};
