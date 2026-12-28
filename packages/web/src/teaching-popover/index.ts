import "@ui-sdk/web/popover";

export type TeachingPopoverAppearance = "default" | "brand";
export type TeachingPopoverSize = "small" | "medium" | "large";
export type TeachingPopoverFooterLayout = "horizontal" | "vertical";

export function applyFluentTeachingPopoverSurface(
  el: HTMLElement,
  options: {
    appearance?: TeachingPopoverAppearance;
    size?: TeachingPopoverSize;
  } = {},
): void {
  el.setAttribute("data-fluent", "teaching-popover-surface");
  el.setAttribute("data-appearance", options.appearance ?? "default");
  el.setAttribute("data-size", options.size ?? "medium");
}

export function applyFluentTeachingPopoverHeader(el: HTMLElement): void {
  el.setAttribute("data-fluent", "teaching-popover-header");
}

export function applyFluentTeachingPopoverTitle(el: HTMLElement): void {
  el.setAttribute("data-fluent", "teaching-popover-title");
}

export function applyFluentTeachingPopoverBody(el: HTMLElement): void {
  el.setAttribute("data-fluent", "teaching-popover-body");
}

export function applyFluentTeachingPopoverFooter(
  el: HTMLElement,
  options: { layout?: TeachingPopoverFooterLayout } = {},
): void {
  el.setAttribute("data-fluent", "teaching-popover-footer");
  el.setAttribute("data-layout", options.layout ?? "horizontal");
}

export function applyFluentTeachingPopoverClose(el: HTMLElement): void {
  el.setAttribute("data-fluent", "teaching-popover-close");
}

export function applyFluentTeachingPopoverArrow(el: HTMLElement): void {
  el.setAttribute("data-fluent", "teaching-popover-arrow");
}

export { createPopoverController as createTeachingPopoverController } from "@ui-sdk/web/popover";
export type {
  PopoverApi as TeachingPopoverApi,
  PopoverArrowState as TeachingPopoverArrowState,
  PopoverContentProps as TeachingPopoverSurfaceProps,
  PopoverContentState as TeachingPopoverSurfaceState,
  PopoverController as TeachingPopoverController,
  PopoverDismissReason as TeachingPopoverDismissReason,
  PopoverEvents as TeachingPopoverEvents,
  PopoverFinalFocus as TeachingPopoverFinalFocus,
  PopoverInitialFocus as TeachingPopoverInitialFocus,
  PopoverOpenChangeReason as TeachingPopoverOpenChangeReason,
  PopoverOptions as TeachingPopoverOptions,
  PopoverPayloadChangeReason as TeachingPopoverPayloadChangeReason,
  PopoverPrimitive as TeachingPopoverPrimitive,
  PopoverShortcutProps as TeachingPopoverShortcutProps,
  PopoverShortcutState as TeachingPopoverShortcutState,
  PopoverTriggerProps as TeachingPopoverTriggerProps,
  PopoverTriggerState as TeachingPopoverTriggerState,
  UiPopoverElement,
} from "@ui-sdk/web/popover";
