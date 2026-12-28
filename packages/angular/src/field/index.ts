import { Directive, input } from "@angular/core";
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
} from "@ui-sdk/angular/field";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldSize = "small" | "medium" | "large";
export type FieldValidationState = "error" | "warning" | "success" | "none";

@Directive({
  selector: "[fluentField]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiField,
      inputs: ["name", "disabled", "invalid", "debug"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'field'",
    "[attr.data-orientation]": "orientation()",
    "[attr.data-size]": "size()",
    "[attr.data-validation-state]": "validationState()",
  },
})
export class Field {
  readonly orientation = input<FieldOrientation>("vertical");
  readonly size = input<FieldSize>("medium");
  readonly validationState = input<FieldValidationState>("none");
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
} from "@ui-sdk/angular/field";
