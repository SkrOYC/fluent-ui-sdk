import { defineComponent, h, type PropType } from "vue";
import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/vue/radio";

export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

export const RadioGroup = defineComponent({
  name: "FluentRadioGroup",
  inheritAttrs: false,
  props: {
    layout: {
      type: String as PropType<RadioGroupLayout>,
      default: "vertical",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiRadioGroup,
        {
          ...attrs,
          "data-fluent": "radio-group",
          "data-layout": props.layout,
        },
        slots,
      );
  },
});

export const Radio = defineComponent({
  name: "FluentRadio",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiRadio,
        {
          ...attrs,
          value: props.value,
          "data-fluent": "radio",
        },
        slots,
      );
  },
});

export { RadioIndicator, createRadioGroupController };
export type {
  RadioGroupApi,
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupOptions,
  RadioGroupPrimitive,
  RadioGroupState,
  RadioGroupValueChangeReason,
  RadioIndicatorProps,
  RadioIndicatorState,
  RadioProps,
  RadioState,
} from "@ui-sdk/vue/radio";
