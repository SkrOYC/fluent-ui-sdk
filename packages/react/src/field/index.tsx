"use client";

import {
  Field as UiField,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
} from "@ui-sdk/react/field";
import type { ComponentProps } from "react";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldSize = "small" | "medium" | "large";
export type FieldValidationState = "error" | "warning" | "success" | "none";

export type FieldProps = ComponentProps<typeof UiField> & {
  orientation?: FieldOrientation;
  size?: FieldSize;
  validationState?: FieldValidationState;
};

export function Field({
  orientation = "vertical",
  size = "medium",
  validationState = "none",
  ...props
}: FieldProps) {
  return (
    <UiField
      data-fluent="field"
      data-orientation={orientation}
      data-size={size}
      data-validation-state={validationState}
      {...props}
    />
  );
}

export {
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
};
export type {
  FieldApi,
  FieldDescriptionState,
  FieldErrorProps,
  FieldErrorState,
  FieldGroupPrimitive,
  FieldOptions,
  FieldPrimitive,
  FieldSetOptions,
  FieldSetPrimitive,
  FieldSetState,
  FieldState,
  ValidityKey,
} from "@ui-sdk/react/field";
