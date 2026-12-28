import "@ui-sdk/web/tooltip";

export type TooltipAppearance = "normal" | "inverted";

export function applyFluentTooltipContent(
  el: HTMLElement,
  options: { appearance?: TooltipAppearance } = {},
): void {
  el.setAttribute("data-fluent", "tooltip-content");
  el.setAttribute("data-appearance", options.appearance ?? "normal");
}

export function applyFluentTooltipArrow(el: HTMLElement): void {
  el.setAttribute("data-fluent", "tooltip-arrow");
}

export function applyFluentTooltipShortcut(el: HTMLElement): void {
  el.setAttribute("data-fluent", "tooltip-shortcut");
}

export { createTooltipController } from "@ui-sdk/web/tooltip";
export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentProps,
  TooltipContentState,
  TooltipController,
  TooltipEvents,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipShortcutProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
  UiTooltipElement,
} from "@ui-sdk/web/tooltip";
