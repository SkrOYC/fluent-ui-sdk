import { defineComponent, h, type PropType } from "vue";
import {
  Popover as TeachingPopover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverShortcut as TeachingPopoverShortcut,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger as TeachingPopoverTrigger,
  createPopoverController as createTeachingPopoverController,
} from "@ui-sdk/vue/popover";

export type TeachingPopoverAppearance = "default" | "brand";
export type TeachingPopoverSize = "small" | "medium" | "large";
export type TeachingPopoverFooterLayout = "horizontal" | "vertical";

export const TeachingPopoverSurface = defineComponent({
  name: "FluentTeachingPopoverSurface",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<TeachingPopoverAppearance>,
      default: "default",
    },
    size: {
      type: String as PropType<TeachingPopoverSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiPopoverContent,
        {
          ...attrs,
          "data-fluent": "teaching-popover-surface",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const TeachingPopoverHeader = defineComponent({
  name: "FluentTeachingPopoverHeader",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h("div", { ...attrs, "data-fluent": "teaching-popover-header" }, slots);
  },
});

export const TeachingPopoverTitle = defineComponent({
  name: "FluentTeachingPopoverTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiPopoverTitle,
        { ...attrs, "data-fluent": "teaching-popover-title" },
        slots,
      );
  },
});

export const TeachingPopoverBody = defineComponent({
  name: "FluentTeachingPopoverBody",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiPopoverDescription,
        { ...attrs, "data-fluent": "teaching-popover-body" },
        slots,
      );
  },
});

export const TeachingPopoverFooter = defineComponent({
  name: "FluentTeachingPopoverFooter",
  inheritAttrs: false,
  props: {
    layout: {
      type: String as PropType<TeachingPopoverFooterLayout>,
      default: "horizontal",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        "div",
        {
          ...attrs,
          "data-fluent": "teaching-popover-footer",
          "data-layout": props.layout,
        },
        slots,
      );
  },
});

export const TeachingPopoverClose = defineComponent({
  name: "FluentTeachingPopoverClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiPopoverClose,
        { ...attrs, "data-fluent": "teaching-popover-close" },
        slots,
      );
  },
});

export const TeachingPopoverArrow = defineComponent({
  name: "FluentTeachingPopoverArrow",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiPopoverArrow,
        { ...attrs, "data-fluent": "teaching-popover-arrow" },
        slots,
      );
  },
});

export {
  TeachingPopover,
  TeachingPopoverShortcut,
  TeachingPopoverTrigger,
  createTeachingPopoverController,
};
export type {
  PopoverApi as TeachingPopoverApi,
  PopoverArrowState as TeachingPopoverArrowState,
  PopoverContentProps as TeachingPopoverSurfaceProps,
  PopoverContentState as TeachingPopoverSurfaceState,
  PopoverController as TeachingPopoverController,
  PopoverDismissReason as TeachingPopoverDismissReason,
  PopoverFinalFocus as TeachingPopoverFinalFocus,
  PopoverInitialFocus as TeachingPopoverInitialFocus,
  PopoverOpenChangeReason as TeachingPopoverOpenChangeReason,
  PopoverOptions as TeachingPopoverOptions,
  PopoverPayloadChangeReason as TeachingPopoverPayloadChangeReason,
  PopoverPrimitive as TeachingPopoverPrimitive,
  PopoverShortcutProps as TeachingPopoverShortcutProps,
  PopoverShortcutState as TeachingPopoverShortcutState,
  PopoverTriggerProps as TeachingPopoverTriggerProps,
  PopoverTriggerState as TeachingPopoverTriggerState,
} from "@ui-sdk/vue/popover";
