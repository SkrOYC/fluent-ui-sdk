import { Directive } from "@angular/core";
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
export class Dialog {}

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
