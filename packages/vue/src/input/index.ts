import { Input as UiInput, InputClear, InputGroup } from "@ui-sdk/vue/input";
import { defineComponent, h, type PropType } from "vue";

export type InputAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type InputSize = "small" | "medium" | "large";

export const Input = defineComponent({
  name: "FluentInput",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<InputAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<InputSize>,
      default: "medium",
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(UiInput, {
        ...attrs,
        "data-fluent": "input",
        "data-appearance": props.appearance,
        "data-size": props.size,
      });
  },
});

export { InputClear, InputGroup };
