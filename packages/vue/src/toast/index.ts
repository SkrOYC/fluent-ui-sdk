import {
  Toast as UiToast,
  ToastAction as UiToastAction,
  ToastClose as UiToastClose,
  ToastDescription as UiToastDescription,
  ToastProgress as UiToastProgress,
  ToastRegion as UiToastRegion,
  ToastTitle as UiToastTitle,
  createToaster,
  toast,
} from "@ui-sdk/vue/toast";
import { defineComponent, h, type PropType } from "vue";

export type FluentToastAppearance = "default" | "inverted";
export type FluentToastIntent = "info" | "success" | "warning" | "error";

export const ToastRegion = defineComponent({
  name: "FluentToastRegion",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToastRegion,
        {
          ...attrs,
          "data-fluent": "toast-region",
        },
        slots,
      );
  },
});

export const Toast = defineComponent({
  name: "FluentToast",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<FluentToastAppearance>,
      default: "default",
    },
    intent: {
      type: String as PropType<FluentToastIntent>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiToast,
        {
          ...attrs,
          "data-fluent": "toast",
          "data-appearance": props.appearance,
          "data-intent": props.intent,
        },
        slots,
      );
  },
});

export const ToastTitle = defineComponent({
  name: "FluentToastTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToastTitle,
        {
          ...attrs,
          "data-fluent": "toast-title",
        },
        slots,
      );
  },
});

export const ToastDescription = defineComponent({
  name: "FluentToastDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToastDescription,
        {
          ...attrs,
          "data-fluent": "toast-description",
        },
        slots,
      );
  },
});

export const ToastProgress = defineComponent({
  name: "FluentToastProgress",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToastProgress,
        {
          ...attrs,
          "data-fluent": "toast-progress",
        },
        slots,
      );
  },
});

export const ToastAction = defineComponent({
  name: "FluentToastAction",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToastAction,
        {
          ...attrs,
          "data-fluent": "toast-action",
        },
        slots,
      );
  },
});

export const ToastClose = defineComponent({
  name: "FluentToastClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToastClose,
        {
          ...attrs,
          "data-fluent": "toast-close",
        },
        slots,
      );
  },
});

export { createToaster, toast };
export type {
  ToastActionData,
  ToastActionDetails,
  ToastActionProps,
  ToastButtonState,
  ToastCancel,
  ToastCloseProps,
  ToastContent,
  ToastData,
  ToastDismissDetails,
  ToastDismissReason,
  ToastItem,
  ToastOptions,
  ToastPauseReason,
  ToastProgressState,
  ToastRegionOptions,
  ToastRegionPrimitive,
  ToastRegionState,
  ToastState,
  ToastType,
  Toaster,
} from "@ui-sdk/vue/toast";
