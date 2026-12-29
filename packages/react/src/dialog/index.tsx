"use client";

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
  type DialogProps as UiDialogProps,
} from "@ui-sdk/react/dialog";
import type { ComponentProps } from "react";

export type DialogModalType = "modal" | "non-modal" | "alert";

export type DialogProps = UiDialogProps & {
  modalType?: DialogModalType;
};

export function Dialog({
  modalType = "modal",
  modal,
  dismissible,
  closeOnOutsidePress,
  ...rest
}: DialogProps) {
  const resolvedModal = modal ?? modalType !== "non-modal";
  const resolvedDismissible = dismissible ?? modalType !== "alert";
  const resolvedCloseOnOutsidePress = closeOnOutsidePress ?? modalType === "modal";

  return (
    <UiDialog
      {...rest}
      modal={resolvedModal}
      dismissible={resolvedDismissible}
      closeOnOutsidePress={resolvedCloseOnOutsidePress}
    />
  );
}

export type DialogBackdropProps = ComponentProps<typeof UiDialogBackdrop>;
export function DialogBackdrop(props: DialogBackdropProps) {
  return <UiDialogBackdrop {...props} data-fluent="dialog-backdrop" />;
}

export type DialogViewportProps = ComponentProps<typeof UiDialogViewport>;
export function DialogViewport(props: DialogViewportProps) {
  return <UiDialogViewport {...props} data-fluent="dialog-viewport" />;
}

export type DialogContentProps<Payload = unknown> = ComponentProps<typeof UiDialogContent<Payload>>;
export function DialogContent<Payload = unknown>(props: DialogContentProps<Payload>) {
  return <UiDialogContent {...props} data-fluent="dialog-content" />;
}

export type DialogTitleProps = ComponentProps<typeof UiDialogTitle>;
export function DialogTitle(props: DialogTitleProps) {
  return <UiDialogTitle {...props} data-fluent="dialog-title" />;
}

export type DialogDescriptionProps = ComponentProps<typeof UiDialogDescription>;
export function DialogDescription(props: DialogDescriptionProps) {
  return <UiDialogDescription {...props} data-fluent="dialog-description" />;
}

export type DialogCloseProps = ComponentProps<typeof UiDialogClose>;
export function DialogClose(props: DialogCloseProps) {
  return <UiDialogClose {...props} data-fluent="dialog-close" />;
}

export { DialogShortcut, DialogTrigger, createDialogController };
export type {
  DialogApi,
  DialogBackdropState,
  DialogCloseActionDetails,
  DialogCloseState,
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
  DialogViewportState,
} from "@ui-sdk/react/dialog";
