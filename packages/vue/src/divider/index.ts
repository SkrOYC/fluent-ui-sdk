import { defineComponent, h, type PropType } from "vue";
import { Separator as UiSeparator } from "@ui-sdk/vue/separator";

export type DividerAppearance = "default" | "strong" | "subtle" | "brand";
export type DividerAlignContent = "start" | "center" | "end";

export const Divider = defineComponent({
  name: "FluentDivider",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<DividerAppearance>,
      default: "default",
    },
    alignContent: {
      type: String as PropType<DividerAlignContent>,
      default: "center",
    },
    inset: {
      type: Boolean,
      default: false,
    },
    vertical: {
      type: Boolean,
      default: false,
    },
    orientation: {
      type: String as PropType<"horizontal" | "vertical">,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiSeparator,
        {
          ...attrs,
          orientation: props.orientation ?? (props.vertical ? "vertical" : "horizontal"),
          "data-fluent": "divider",
          "data-appearance": props.appearance,
          "data-align-content": props.alignContent,
          "data-inset": props.inset ? "true" : undefined,
        },
        slots,
      );
  },
});

export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
} from "@ui-sdk/vue/separator";
