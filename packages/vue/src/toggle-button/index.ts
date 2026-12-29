import { Toggle as UiToggle, ToggleGroup, ToggleIcon } from "@ui-sdk/vue/toggle";
import { defineComponent, h, type PropType } from "vue";

export type ToggleButtonAppearance = "secondary" | "primary" | "outline" | "subtle" | "transparent";
export type ToggleButtonSize = "small" | "medium" | "large";
export type ToggleButtonShape = "rounded" | "circular" | "square";

export const ToggleButton = defineComponent({
  name: "FluentToggleButton",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<ToggleButtonAppearance>,
      default: "secondary",
    },
    size: {
      type: String as PropType<ToggleButtonSize>,
      default: "medium",
    },
    shape: {
      type: String as PropType<ToggleButtonShape>,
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
        UiToggle,
        {
          ...attrs,
          "data-fluent": "toggle-button",
          "data-appearance": props.appearance,
          "data-size": props.size,
          "data-shape": props.shape,
          "data-icon-only": props.iconOnly ? "true" : undefined,
        },
        slots,
      );
  },
});

export { ToggleGroup, ToggleIcon };
