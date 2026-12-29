import { Button as UiButton } from "@ui-sdk/vue/button";
import { defineComponent, h, type PropType } from "vue";

export type ButtonAppearance = "secondary" | "primary" | "outline" | "subtle" | "transparent";
export type ButtonSize = "small" | "medium" | "large";
export type ButtonShape = "rounded" | "circular" | "square";

export const Button = defineComponent({
  name: "FluentButton",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<ButtonAppearance>,
      default: "secondary",
    },
    size: {
      type: String as PropType<ButtonSize>,
      default: "medium",
    },
    shape: {
      type: String as PropType<ButtonShape>,
      default: "rounded",
    },
    iconOnly: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiButton,
        {
          ...attrs,
          "data-fluent": "button",
          "data-appearance": props.appearance,
          "data-size": props.size,
          "data-shape": props.shape,
          "data-icon-only": props.iconOnly ? "true" : undefined,
        },
        slots,
      );
  },
});
