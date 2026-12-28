import "@ui-sdk/web/dialog";

export type DialogModalType = "modal" | "non-modal" | "alert";

export function applyFluentDialog(
  el: HTMLElement,
  options: { modalType?: DialogModalType } = {},
): void {
  const modalType = options.modalType ?? "modal";
  el.setAttribute("data-fluent", "dialog");
  if (modalType === "non-modal") {
    el.setAttribute("modal", "false");
    el.setAttribute("close-on-outside-press", "false");
  } else if (modalType === "alert") {
    el.setAttribute("modal", "true");
    el.setAttribute("dismissible", "false");
    el.setAttribute("close-on-outside-press", "false");
  }
}

export function applyFluentDialogBackdrop(el: HTMLElement): void {
  el.setAttribute("data-fluent", "dialog-backdrop");
}

export function applyFluentDialogViewport(el: HTMLElement): void {
  el.setAttribute("data-fluent", "dialog-viewport");
}

export function applyFluentDialogContent(el: HTMLElement): void {
  el.setAttribute("data-fluent", "dialog-content");
}

export function applyFluentDialogTitle(el: HTMLElement): void {
  el.setAttribute("data-fluent", "dialog-title");
}

export function applyFluentDialogDescription(el: HTMLElement): void {
  el.setAttribute("data-fluent", "dialog-description");
}

export function applyFluentDialogClose(el: HTMLElement): void {
  el.setAttribute("data-fluent", "dialog-close");
}

export { createDialogController } from "@ui-sdk/web/dialog";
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
  DialogEvents,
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
  UiDialogElement,
} from "@ui-sdk/web/dialog";
