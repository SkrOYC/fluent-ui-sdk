import "@ui-sdk/web/popover";

export type PopoverAppearance = "default" | "brand" | "inverted";
export type PopoverSize = "small" | "medium" | "large";

export function applyFluentPopoverContent(
  el: HTMLElement,
  options: { appearance?: PopoverAppearance; size?: PopoverSize } = {},
): void {
  el.setAttribute("data-fluent", "popover-content");
  el.setAttribute("data-appearance", options.appearance ?? "default");
  el.setAttribute("data-size", options.size ?? "medium");
}

export function applyFluentPopoverArrow(el: HTMLElement): void {
  el.setAttribute("data-fluent", "popover-arrow");
}

export function applyFluentPopoverTitle(el: HTMLElement): void {
  el.setAttribute("data-fluent", "popover-title");
}

export function applyFluentPopoverDescription(el: HTMLElement): void {
  el.setAttribute("data-fluent", "popover-description");
}

export function applyFluentPopoverClose(el: HTMLElement): void {
  el.setAttribute("data-fluent", "popover-close");
}

export { createPopoverController } from "@ui-sdk/web/popover";
export type {
  PopoverApi,
  PopoverArrowState,
  PopoverContentProps,
  PopoverContentState,
  PopoverController,
  PopoverDismissReason,
  PopoverEvents,
  PopoverFinalFocus,
  PopoverInitialFocus,
  PopoverOpenChangeReason,
  PopoverOptions,
  PopoverPayloadChangeReason,
  PopoverPrimitive,
  PopoverShortcutProps,
  PopoverShortcutState,
  PopoverTriggerProps,
  PopoverTriggerState,
  UiPopoverElement,
} from "@ui-sdk/web/popover";
