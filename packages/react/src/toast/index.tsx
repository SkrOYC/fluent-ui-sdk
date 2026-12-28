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
  type ToastRegionProps as UiToastRegionProps,
} from "@ui-sdk/react/toast";
import type * as React from "react";

export type FluentToastAppearance = "default" | "inverted";
export type FluentToastIntent = "info" | "success" | "warning" | "error";

export type ToastRegionProps = UiToastRegionProps;

export type ToastProps = React.ComponentPropsWithoutRef<typeof UiToast> & {
  appearance?: FluentToastAppearance;
  intent?: FluentToastIntent;
};

export type ToastTitleProps = React.ComponentPropsWithoutRef<typeof UiToastTitle>;
export type ToastDescriptionProps = React.ComponentPropsWithoutRef<typeof UiToastDescription>;
export type ToastProgressProps = React.ComponentPropsWithoutRef<typeof UiToastProgress>;
export type ToastActionProps = React.ComponentPropsWithoutRef<typeof UiToastAction>;
export type ToastCloseProps = React.ComponentPropsWithoutRef<typeof UiToastClose>;

export function ToastRegion(props: ToastRegionProps) {
  return <UiToastRegion {...props} data-fluent="toast-region" />;
}

export function Toast({ appearance = "default", intent, ...props }: ToastProps) {
  return (
    <UiToast
      {...props}
      data-fluent="toast"
      data-appearance={appearance}
      data-intent={intent}
    />
  );
}

export function ToastTitle(props: ToastTitleProps) {
  return <UiToastTitle {...props} data-fluent="toast-title" />;
}

export function ToastDescription(props: ToastDescriptionProps) {
  return <UiToastDescription {...props} data-fluent="toast-description" />;
}

export function ToastProgress(props: ToastProgressProps) {
  return <UiToastProgress {...props} data-fluent="toast-progress" />;
}

export function ToastAction(props: ToastActionProps) {
  return <UiToastAction {...props} data-fluent="toast-action" />;
}

export function ToastClose(props: ToastCloseProps) {
  return <UiToastClose {...props} data-fluent="toast-close" />;
}

export { createToaster, toast };
export type {
  ToastActionData,
  ToastActionDetails,
  ToastButtonState,
  ToastCancel,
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
} from "@ui-sdk/react/toast";
