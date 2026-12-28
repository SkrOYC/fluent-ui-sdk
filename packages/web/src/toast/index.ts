import { createToaster, toast } from "@ui-sdk/web/toast";

export type FluentToastAppearance = "default" | "inverted";
export type FluentToastIntent = "info" | "success" | "warning" | "error";

export type FluentToastOptions = {
  appearance?: FluentToastAppearance;
  intent?: FluentToastIntent;
};

export function applyFluentToastRegion(element: HTMLElement): void {
  element.setAttribute("data-fluent", "toast-region");
}

export function applyFluentToast(element: HTMLElement, options: FluentToastOptions = {}): void {
  element.setAttribute("data-fluent", "toast");
  element.setAttribute("data-appearance", options.appearance ?? "default");
  if (options.intent) {
    element.setAttribute("data-intent", options.intent);
  } else {
    element.removeAttribute("data-intent");
  }
}

export function applyFluentToastTitle(element: HTMLElement): void {
  element.setAttribute("data-fluent", "toast-title");
}

export function applyFluentToastDescription(element: HTMLElement): void {
  element.setAttribute("data-fluent", "toast-description");
}

export function applyFluentToastProgress(element: HTMLElement): void {
  element.setAttribute("data-fluent", "toast-progress");
}

export function applyFluentToastAction(element: HTMLElement): void {
  element.setAttribute("data-fluent", "toast-action");
}

export function applyFluentToastClose(element: HTMLElement): void {
  element.setAttribute("data-fluent", "toast-close");
}

export { createToaster, toast };
export type { ToastContent } from "@ui-sdk/web/toast";
