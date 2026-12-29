import { Directive, effect, inject, input } from "@angular/core";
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
} from "@ui-sdk/angular/dialog";

export type DialogModalType = "modal" | "non-modal" | "alert";

@Directive({
  selector: "[fluentDialog]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDialog,
      inputs: [
        "open",
        "defaultOpen",
        "modal",
        "closeOnOutsidePress",
        "dismissible",
        "persistentElements",
        "pendingAnnouncement",
        "presentation",
        "controller",
        "debug",
        "container",
      ],
      outputs: [
        "openChange",
        "beforeOpenChange",
        "openChangeComplete",
        "payloadChange",
        "beforePayloadChange",
        "dismissAttempt",
      ],
    },
  ],
})
export class Dialog {
  readonly modalType = input<DialogModalType | undefined>(undefined);
  private readonly uiDialog = inject(UiDialog, { self: true });

  constructor() {
    let appliedModalType = false;
    effect(() => {
      const mt = this.modalType();
      if (mt === undefined && !appliedModalType) {
        return;
      }
      appliedModalType = mt !== undefined;
      const effectiveModalType = mt ?? "modal";
      const resolvedModal = this.uiDialog.modal() ?? effectiveModalType !== "non-modal";
      const resolvedDismissible = this.uiDialog.dismissible() ?? effectiveModalType !== "alert";
      const resolvedCloseOnOutsidePress =
        this.uiDialog.closeOnOutsidePress() ?? effectiveModalType === "modal";
      this.uiDialog.handle.instance.setOptions({
        id: this.uiDialog.handle.instance.id,
        ...((v) => (v !== undefined ? { open: v } : {}))(this.uiDialog.open()),
        ...((v) => (v !== undefined ? { defaultOpen: v } : {}))(this.uiDialog.defaultOpen()),
        modal: resolvedModal,
        closeOnOutsidePress: resolvedCloseOnOutsidePress,
        ...((v) => (v !== undefined ? { presentation: v } : {}))(this.uiDialog.presentation()),
        dismissible: resolvedDismissible,
        ...((v) => (v !== undefined ? { debug: v } : {}))(this.uiDialog.debug()),
        ...((v) => (v !== undefined ? { persistentElements: v } : {}))(
          this.uiDialog.persistentElements(),
        ),
        ...((v) => (v !== undefined ? { pendingAnnouncement: v } : {}))(
          this.uiDialog.pendingAnnouncement(),
        ),
        ...((v) => (v !== undefined ? { controller: v } : {}))(this.uiDialog.controller()),
        onOpenChange: (open, details) => {
          this.uiDialog.beforeOpenChange.emit({ ...details, value: open });
          if (!details.canceled) {
            this.uiDialog.openChange.emit(open);
          }
        },
        onOpenChangeComplete: (open: boolean) => {
          this.uiDialog.openChangeComplete.emit(open);
        },
        onPayloadChange: (payload, details) => {
          this.uiDialog.beforePayloadChange.emit({
            ...details,
            value: payload,
          });
          if (!details.canceled) {
            this.uiDialog.payloadChange.emit(payload);
          }
        },
        onDismissAttempt: (details) => {
          this.uiDialog.dismissAttempt.emit(details);
        },
      });
    });
  }
}

@Directive({
  selector: "[fluentDialogBackdrop]",
  standalone: true,
  hostDirectives: [{ directive: UiDialogBackdrop }],
  host: {
    "[attr.data-fluent]": "'dialog-backdrop'",
  },
})
export class DialogBackdrop {}

@Directive({
  selector: "[fluentDialogViewport]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDialogViewport,
      inputs: ["keepMounted", "uiDialogViewport"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'dialog-viewport'",
  },
})
export class DialogViewport {}

@Directive({
  selector: "[fluentDialogContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDialogContent,
      inputs: [
        "initialFocus",
        "finalFocus",
        "keepMounted",
        "inline",
        "container",
        "uiDialogContent",
      ],
    },
  ],
  host: {
    "[attr.data-fluent]": "'dialog-content'",
  },
})
export class DialogContent {}

@Directive({
  selector: "[fluentDialogTitle]",
  standalone: true,
  hostDirectives: [{ directive: UiDialogTitle }],
  host: {
    "[attr.data-fluent]": "'dialog-title'",
  },
})
export class DialogTitle {}

@Directive({
  selector: "[fluentDialogDescription]",
  standalone: true,
  hostDirectives: [{ directive: UiDialogDescription }],
  host: {
    "[attr.data-fluent]": "'dialog-description'",
  },
})
export class DialogDescription {}

@Directive({
  selector: "[fluentDialogClose]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDialogClose,
      inputs: ["value"],
      outputs: ["action"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'dialog-close'",
  },
})
export class DialogClose {}

export { DialogShortcut, DialogTrigger, createDialogController };
export type {
  DialogApi,
  DialogBackdropState,
  DialogCloseAction,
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
  DialogOpenChange,
  DialogOpenChangeDetails,
  DialogOpenChangeReason,
  DialogOptions,
  DialogPayloadChange,
  DialogPayloadChangeReason,
  DialogPrimitive,
  DialogShortcutProps,
  DialogShortcutState,
  DialogTriggerProps,
  DialogTriggerState,
  DialogViewportProps,
  DialogViewportState,
} from "@ui-sdk/angular/dialog";
