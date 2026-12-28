import "@ui-sdk/web/field";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldSize = "small" | "medium" | "large";
export type FieldValidationState = "error" | "warning" | "success" | "none";

export function applyFluentField(
  el: HTMLElement,
  options: {
    orientation?: FieldOrientation;
    size?: FieldSize;
    validationState?: FieldValidationState;
  } = {},
): void {
  el.setAttribute("data-fluent", "field");
  el.setAttribute("data-orientation", options.orientation ?? "vertical");
  el.setAttribute("data-size", options.size ?? "medium");
  el.setAttribute("data-validation-state", options.validationState ?? "none");
}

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
  UiFieldElement,
  UiFieldGroupElement,
  UiFieldSetElement,
  ValidityKey,
} from "@ui-sdk/web/field";
