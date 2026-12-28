import { defineComponent, h, type PropType } from "vue";
import {
  Drawer as UiDrawer,
  DrawerBackdrop as UiDrawerBackdrop,
  DrawerClose as UiDrawerClose,
  DrawerContent as UiDrawerContent,
  DrawerDescription as UiDrawerDescription,
  DrawerHandle as UiDrawerHandle,
  DrawerOutlet,
  DrawerShortcut,
  DrawerTitle as UiDrawerTitle,
  DrawerTrigger,
  createDrawerController,
  sheetPhysics,
} from "@ui-sdk/vue/drawer";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom";
export type DrawerSize = "small" | "medium" | "large" | "full";

export const Drawer = defineComponent({
  name: "FluentDrawer",
  inheritAttrs: false,
  props: {
    type: {
      type: String as PropType<DrawerType>,
      default: "overlay",
    },
    position: {
      type: String as PropType<DrawerPosition>,
      default: "start",
    },
    modal: {
      type: [Boolean, String] as PropType<boolean | "trap-focus">,
      default: undefined,
    },
    side: {
      type: String as PropType<DrawerPosition | "left" | "right" | "top">,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiDrawer,
        {
          ...attrs,
          modal: props.modal ?? props.type === "overlay",
          side: props.side ?? props.position,
        },
        slots,
      );
  },
});

export const DrawerBackdrop = defineComponent({
  name: "FluentDrawerBackdrop",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDrawerBackdrop, { ...attrs, "data-fluent": "drawer-backdrop" }, slots);
  },
});

export const DrawerContent = defineComponent({
  name: "FluentDrawerContent",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<DrawerSize>,
      default: "small",
    },
    separator: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiDrawerContent,
        {
          ...attrs,
          "data-fluent": "drawer-content",
          "data-size": props.size,
          "data-separator": props.separator ? "true" : undefined,
        },
        slots,
      );
  },
});

export const DrawerHandle = defineComponent({
  name: "FluentDrawerHandle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDrawerHandle, { ...attrs, "data-fluent": "drawer-handle" }, slots);
  },
});

export const DrawerTitle = defineComponent({
  name: "FluentDrawerTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDrawerTitle, { ...attrs, "data-fluent": "drawer-title" }, slots);
  },
});

export const DrawerDescription = defineComponent({
  name: "FluentDrawerDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiDrawerDescription,
        { ...attrs, "data-fluent": "drawer-description" },
        slots,
      );
  },
});

export const DrawerClose = defineComponent({
  name: "FluentDrawerClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDrawerClose, { ...attrs, "data-fluent": "drawer-close" }, slots);
  },
});

export {
  DrawerOutlet,
  DrawerShortcut,
  DrawerTrigger,
  createDrawerController,
  sheetPhysics,
};
export type {
  DrawerApi,
  DrawerBackdropState,
  DrawerContentProps,
  DrawerContentState,
  DrawerController,
  DrawerDismissAttemptDetails,
  DrawerDismissReason,
  DrawerDriver,
  DrawerHandleState,
  DrawerKeyframes,
  DrawerOpenChangeReason,
  DrawerOptions,
  DrawerOutletProps,
  DrawerOutletState,
  DrawerPayloadChangeReason,
  DrawerPrimitive,
  DrawerSide,
  DrawerSnapPointChangeReason,
  DrawerTriggerProps,
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/vue/drawer";
