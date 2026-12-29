import { Switch as UiSwitch, SwitchThumb } from "@ui-sdk/vue/switch";
import { defineComponent, h, type PropType } from "vue";

export type SwitchLabelPosition = "after" | "before" | "above";

export const Switch = defineComponent({
  name: "FluentSwitch",
  inheritAttrs: false,
  props: {
    labelPosition: {
      type: String as PropType<SwitchLabelPosition>,
      default: "after",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiSwitch,
        {
          ...attrs,
          "data-fluent": "switch",
          "data-label-position": props.labelPosition,
        },
        slots,
      );
  },
});

export { SwitchThumb };
