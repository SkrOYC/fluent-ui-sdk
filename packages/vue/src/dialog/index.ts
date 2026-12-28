import { defineComponent, h, type PropType } from "vue";
import {
  Dialog as UiDialog,
  DialogBackdrop as UiDialogBackdrop,
  DialogClose as UiDialogClose,
  DialogContent as UiDialogContent,
  DialogDescription as UiDialogDescription,
  DialogShortcut,
  DialogTitle as UiDialogTitle,
  DialogTrigger,
  DialogViewport as UiDialogViewport,
  createDialogController,
} from "@ui-sdk/vue/dialog";

export type DialogModalType = "modal" | "non-modal" | "alert";

export const Dialog = defineComponent({
  name: "FluentDialog",
  inheritAttrs: false,
  props: {
    modalType: {
      type: String as PropType<DialogModalType>,
      default: "modal",
    },
    modal: {
      type: [Boolean, String] as PropType<boolean | "trap-focus">,
      default: undefined,
    },
    dismissible: {
      type: Boolean,
      default: undefined,
    },
    closeOnOutsidePress: {
      type: Boolean,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiDialog,
        {
          ...attrs,
          modal: props.modal ?? props.modalType !== "non-modal",
          dismissible: props.dismissible ?? props.modalType !== "alert",
          closeOnOutsidePress:
            props.closeOnOutsidePress ?? props.modalType === "modal",
        },
        slots,
      );
  },
});

export const DialogBackdrop = defineComponent({
  name: "FluentDialogBackdrop",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDialogBackdrop, { ...attrs, "data-fluent": "dialog-backdrop" }, slots);
  },
});

export const DialogViewport = defineComponent({
  name: "FluentDialogViewport",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDialogViewport, { ...attrs, "data-fluent": "dialog-viewport" }, slots);
  },
});

export const DialogContent = defineComponent({
  name: "FluentDialogContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDialogContent, { ...attrs, "data-fluent": "dialog-content" }, slots);
  },
});

export const DialogTitle = defineComponent({
  name: "FluentDialogTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDialogTitle, { ...attrs, "data-fluent": "dialog-title" }, slots);
  },
});

export const DialogDescription = defineComponent({
  name: "FluentDialogDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiDialogDescription,
        { ...attrs, "data-fluent": "dialog-description" },
        slots,
      );
  },
});

export const DialogClose = defineComponent({
  name: "FluentDialogClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiDialogClose, { ...attrs, "data-fluent": "dialog-close" }, slots);
  },
});

export { DialogShortcut, DialogTrigger, createDialogController };
export type {
  DialogApi,
  DialogBackdropState,
  DialogCloseActionDetails,
  DialogCloseProps,
  DialogCloseState,
  DialogContentProps,
  DialogContentState,
  DialogController,
  DialogDismissAttemptDetails,
  DialogDismissReason,
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeDetails,
  DialogOpenChangeReason,
  DialogOptions,
  DialogPayloadChangeReason,
  DialogPrimitive,
  DialogShortcutProps,
  DialogShortcutState,
  DialogTriggerProps,
  DialogTriggerState,
  DialogViewportProps,
  DialogViewportState,
} from "@ui-sdk/vue/dialog";
