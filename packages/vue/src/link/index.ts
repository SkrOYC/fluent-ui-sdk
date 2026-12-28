import { Button as UiButton } from "@ui-sdk/vue/button";
import { defineComponent, h, type PropType } from "vue";

export type LinkAppearance = "default" | "subtle";

export const Link = defineComponent({
  name: "FluentLink",
  props: {
    appearance: {
      type: String as PropType<LinkAppearance>,
      default: "default",
    },
    inline: {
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
          "data-fluent": "link",
          "data-appearance": props.appearance,
          "data-inline": props.inline ? "true" : undefined,
        },
        slots,
      );
  },
});
