import "@ui-sdk/web/select";
export { createSelectController as createDropdownController } from "@ui-sdk/web/select";

export type DropdownAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DropdownSize = "small" | "medium" | "large";

export interface FluentDropdownTriggerOptions {
  appearance?: DropdownAppearance;
  size?: DropdownSize;
}

export function applyFluentDropdownTrigger(
  el: HTMLElement,
  options: FluentDropdownTriggerOptions = {},
): HTMLElement {
  el.setAttribute("data-fluent", "dropdown-trigger");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");
  return el;
}

export function applyFluentDropdownPart(
  el: HTMLElement,
  part:
    | "dropdown-label"
    | "dropdown-value"
    | "dropdown-content"
    | "dropdown-list"
    | "dropdown-option"
    | "dropdown-option-text"
    | "dropdown-option-indicator"
    | "dropdown-option-group"
    | "dropdown-option-group-label"
    | "dropdown-separator"
    | "dropdown-clear"
    | "dropdown-empty",
): HTMLElement {
  el.setAttribute("data-fluent", part);
  return el;
}
