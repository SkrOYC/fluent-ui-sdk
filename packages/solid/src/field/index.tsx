import {
  Field as UiField,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@ui-sdk/solid/field";
import { omit, type ComponentProps } from "solid-js";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldSize = "small" | "medium" | "large";
export type FieldValidationState = "error" | "warning" | "success" | "none";

export type FieldProps = ComponentProps<typeof UiField> & {
  orientation?: FieldOrientation;
  size?: FieldSize;
  validationState?: FieldValidationState;
};

export function Field(props: FieldProps) {
  const rest = omit(props, "orientation", "size", "validationState");
  return (
    <UiField
      {...rest}
      data-fluent="field"
      data-orientation={props.orientation ?? "vertical"}
      data-size={props.size ?? "medium"}
      data-validation-state={props.validationState ?? "none"}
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
} from "@ui-sdk/solid/field";
