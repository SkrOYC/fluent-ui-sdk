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
} from "@ui-sdk/solid/toast";
import { omit, type ComponentProps } from "solid-js";

export type FluentToastAppearance = "default" | "inverted";
export type FluentToastIntent = "info" | "success" | "warning" | "error";

export type ToastRegionProps = UiToastRegionProps;

export type ToastProps = ComponentProps<typeof UiToast> & {
  appearance?: FluentToastAppearance;
  intent?: FluentToastIntent;
};

export type ToastTitleProps = ComponentProps<typeof UiToastTitle>;
export type ToastDescriptionProps = ComponentProps<typeof UiToastDescription>;
export type ToastProgressProps = ComponentProps<typeof UiToastProgress>;
export type ToastActionProps = ComponentProps<typeof UiToastAction>;
export type ToastCloseProps = ComponentProps<typeof UiToastClose>;

export function ToastRegion(props: ToastRegionProps) {
  return <UiToastRegion {...props} data-fluent="toast-region" />;
}

export function Toast(props: ToastProps) {
  const rest = omit(props, "appearance", "intent");
  return (
    <UiToast
      {...rest}
      data-fluent="toast"
      data-appearance={props.appearance ?? "default"}
      data-intent={props.intent}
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
} from "@ui-sdk/solid/toast";
