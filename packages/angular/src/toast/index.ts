import { Directive, input } from "@angular/core";
import {
  Toast as UiToast,
  ToastAction as UiToastAction,
  ToastClose as UiToastClose,
  ToastDescription as UiToastDescription,
  ToastProgress as UiToastProgress,
  ToastRegion,
  ToastTitle as UiToastTitle,
  createToaster,
  toast,
} from "@ui-sdk/angular/toast";

export type FluentToastAppearance = "default" | "inverted";
export type FluentToastIntent = "info" | "success" | "warning" | "error";

@Directive({
  selector: "[fluentToastRegion]",
  standalone: true,
  host: {
    "data-fluent": "toast-region",
  },
})
export class FluentToastRegion {}

@Directive({
  selector: "[fluentToast]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToast,
      inputs: ["uiToast: fluentToast"],
    },
  ],
  host: {
    "data-fluent": "toast",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-intent]": "intent() ?? null",
  },
})
export class Toast {
  readonly appearance = input<FluentToastAppearance>("default");
  readonly intent = input<FluentToastIntent | undefined>(undefined);
}

@Directive({
  selector: "[fluentToastTitle]",
  standalone: true,
  hostDirectives: [{ directive: UiToastTitle }],
  host: {
    "data-fluent": "toast-title",
  },
})
export class ToastTitle {}

@Directive({
  selector: "[fluentToastDescription]",
  standalone: true,
  hostDirectives: [{ directive: UiToastDescription }],
  host: {
    "data-fluent": "toast-description",
  },
})
export class ToastDescription {}

@Directive({
  selector: "[fluentToastProgress]",
  standalone: true,
  hostDirectives: [{ directive: UiToastProgress }],
  host: {
    "data-fluent": "toast-progress",
  },
})
export class ToastProgress {}

@Directive({
  selector: "[fluentToastAction]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToastAction,
      inputs: ["dismiss"],
      outputs: ["action"],
    },
  ],
  host: {
    "data-fluent": "toast-action",
  },
})
export class ToastAction {}

@Directive({
  selector: "[fluentToastClose]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToastClose,
      outputs: ["action"],
    },
  ],
  host: {
    "data-fluent": "toast-close",
  },
})
export class ToastClose {}

export { ToastRegion, createToaster, toast };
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
} from "@ui-sdk/angular/toast";
