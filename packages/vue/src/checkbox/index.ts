import { Checkbox as UiCheckbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/vue/checkbox";
import { defineComponent, h, type PropType } from "vue";

export type CheckboxShape = "square" | "circular";
export type CheckboxSize = "medium" | "large";

export const Checkbox = defineComponent({
  name: "FluentCheckbox",
  inheritAttrs: false,
  props: {
    shape: {
      type: String as PropType<CheckboxShape>,
      default: "square",
    },
    size: {
      type: String as PropType<CheckboxSize>,
      default: "medium",
    },
    indeterminate: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiCheckbox,
        {
          ...attrs,
          ...(props.indeterminate ? { checked: "indeterminate" as const } : {}),
          "data-fluent": "checkbox",
          "data-shape": props.shape,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export { CheckboxGroup, CheckboxIndicator };
