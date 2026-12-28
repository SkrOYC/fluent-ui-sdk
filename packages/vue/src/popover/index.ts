import { defineComponent, h, type PropType } from "vue";
import {
  Popover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverShortcut,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from "@ui-sdk/vue/popover";

export type PopoverAppearance = "default" | "brand" | "inverted";
export type PopoverSize = "small" | "medium" | "large";

export const PopoverContent = defineComponent({
  name: "FluentPopoverContent",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<PopoverAppearance>,
      default: "default",
    },
    size: {
      type: String as PropType<PopoverSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiPopoverContent,
        {
          ...attrs,
          "data-fluent": "popover-content",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const PopoverArrow = defineComponent({
  name: "FluentPopoverArrow",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiPopoverArrow, { ...attrs, "data-fluent": "popover-arrow" }, slots);
  },
});

export const PopoverTitle = defineComponent({
  name: "FluentPopoverTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiPopoverTitle, { ...attrs, "data-fluent": "popover-title" }, slots);
  },
});

export const PopoverDescription = defineComponent({
  name: "FluentPopoverDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiPopoverDescription,
        { ...attrs, "data-fluent": "popover-description" },
        slots,
      );
  },
});

export const PopoverClose = defineComponent({
  name: "FluentPopoverClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiPopoverClose, { ...attrs, "data-fluent": "popover-close" }, slots);
  },
});

export { Popover, PopoverShortcut, PopoverTrigger, createPopoverController };
export type {
  PopoverApi,
  PopoverArrowState,
  PopoverContentProps,
  PopoverContentState,
  PopoverController,
  PopoverDismissReason,
  PopoverFinalFocus,
  PopoverInitialFocus,
  PopoverOpenChangeReason,
  PopoverOptions,
  PopoverPayloadChangeReason,
  PopoverPrimitive,
  PopoverShortcutProps,
  PopoverShortcutState,
  PopoverTriggerProps,
  PopoverTriggerState,
} from "@ui-sdk/vue/popover";
