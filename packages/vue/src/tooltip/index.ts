import { defineComponent, h, type PropType } from "vue";
import {
  Tooltip,
  TooltipArrow as UiTooltipArrow,
  TooltipContent as UiTooltipContent,
  TooltipShortcut as UiTooltipShortcut,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/vue/tooltip";

export type TooltipAppearance = "normal" | "inverted";

export const TooltipContent = defineComponent({
  name: "FluentTooltipContent",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<TooltipAppearance>,
      default: "normal",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTooltipContent,
        {
          ...attrs,
          "data-fluent": "tooltip-content",
          "data-appearance": props.appearance,
        },
        slots,
      );
  },
});

export const TooltipArrow = defineComponent({
  name: "FluentTooltipArrow",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiTooltipArrow, { ...attrs, "data-fluent": "tooltip-arrow" }, slots);
  },
});

export const TooltipShortcut = defineComponent({
  name: "FluentTooltipShortcut",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiTooltipShortcut,
        { ...attrs, "data-fluent": "tooltip-shortcut" },
        slots,
      );
  },
});

export { Tooltip, TooltipTrigger, createTooltipController };
export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentProps,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipShortcutProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
} from "@ui-sdk/vue/tooltip";
