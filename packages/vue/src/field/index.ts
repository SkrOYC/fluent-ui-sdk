import { defineComponent, h, type PropType } from "vue";
import {
  Field as UiField,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@ui-sdk/vue/field";

export type FieldOrientation = "vertical" | "horizontal";
export type FieldSize = "small" | "medium" | "large";
export type FieldValidationState = "error" | "warning" | "success" | "none";

export const Field = defineComponent({
  name: "FluentField",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<FieldOrientation>,
      default: "vertical",
    },
    size: {
      type: String as PropType<FieldSize>,
      default: "medium",
    },
    validationState: {
      type: String as PropType<FieldValidationState>,
      default: "none",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiField,
        {
          ...attrs,
          "data-fluent": "field",
          "data-orientation": props.orientation,
          "data-size": props.size,
          "data-validation-state": props.validationState,
        },
        slots,
      );
  },
});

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
} from "@ui-sdk/vue/field";
