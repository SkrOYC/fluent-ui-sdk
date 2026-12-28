import { defineComponent, h, type PropType } from "vue";
import {
  NumberInput as UiNumberInput,
  NumberInputControl as UiNumberInputControl,
  NumberInputDecrement as UiNumberInputDecrement,
  NumberInputGroup as UiNumberInputGroup,
  NumberInputIncrement as UiNumberInputIncrement,
  NumberInputScrubArea as UiNumberInputScrubArea,
  NumberInputScrubAreaCursor as UiNumberInputScrubAreaCursor,
  createNumberInputController,
} from "@ui-sdk/vue/number-input";

export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SpinButtonSize = "small" | "medium";

export const SpinButton = defineComponent({
  name: "FluentSpinButton",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<SpinButtonAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<SpinButtonSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiNumberInput,
        {
          ...attrs,
          "data-fluent": "spin-button",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const SpinButtonGroup = defineComponent({
  name: "FluentSpinButtonGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiNumberInputGroup, { ...attrs, "data-fluent": "spin-button-group" }, slots);
  },
});

export const SpinButtonInput = defineComponent({
  name: "FluentSpinButtonInput",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiNumberInputControl, { ...attrs, "data-fluent": "spin-button-input" }, slots);
  },
});

export const SpinButtonIncrement = defineComponent({
  name: "FluentSpinButtonIncrement",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiNumberInputIncrement, { ...attrs, "data-fluent": "spin-button-increment" }, slots);
  },
});

export const SpinButtonDecrement = defineComponent({
  name: "FluentSpinButtonDecrement",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiNumberInputDecrement, { ...attrs, "data-fluent": "spin-button-decrement" }, slots);
  },
});

export const SpinButtonScrubArea = defineComponent({
  name: "FluentSpinButtonScrubArea",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiNumberInputScrubArea, { ...attrs, "data-fluent": "spin-button-scrub-area" }, slots);
  },
});

export const SpinButtonScrubAreaCursor = defineComponent({
  name: "FluentSpinButtonScrubAreaCursor",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiNumberInputScrubAreaCursor,
        { ...attrs, "data-fluent": "spin-button-scrub-area-cursor" },
        slots,
      );
  },
});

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
} from "@ui-sdk/vue/number-input";
