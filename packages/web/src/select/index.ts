import "@ui-sdk/web/select";
export { createSelectController } from "@ui-sdk/web/select";

export type SelectAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SelectSize = "small" | "medium" | "large";

export interface FluentSelectTriggerOptions {
  appearance?: SelectAppearance;
  size?: SelectSize;
}

export function applyFluentSelectTrigger(
  el: HTMLElement,
  options: FluentSelectTriggerOptions = {},
): HTMLElement {
  el.setAttribute("data-fluent", "select-trigger");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");
  return el;
}

export function applyFluentSelectPart(
  el: HTMLElement,
  part:
    | "select-label"
    | "select-value"
    | "select-value-icon"
    | "select-content"
    | "select-list"
    | "select-item"
    | "select-item-text"
    | "select-item-indicator"
    | "select-item-icon"
    | "select-group"
    | "select-group-label"
    | "select-separator"
    | "select-clear"
    | "select-empty"
    | "select-input"
    | "select-status"
    | "select-select-all"
    | "select-arrow"
    | "select-scroll-up-arrow"
    | "select-scroll-down-arrow",
): HTMLElement {
  el.setAttribute("data-fluent", part);
  return el;
}
