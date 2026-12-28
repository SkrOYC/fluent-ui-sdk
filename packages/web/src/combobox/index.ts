import "@ui-sdk/web/combobox";
export { createComboboxController } from "@ui-sdk/web/combobox";

export type ComboboxAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type ComboboxSize = "small" | "medium" | "large";

export interface FluentComboboxInputOptions {
  appearance?: ComboboxAppearance;
  size?: ComboboxSize;
}

export function applyFluentComboboxInput(
  el: HTMLElement,
  options: FluentComboboxInputOptions = {},
): HTMLElement {
  el.setAttribute("data-fluent", "combobox-input");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");
  return el;
}

export function applyFluentComboboxPart(
  el: HTMLElement,
  part:
    | "combobox-label"
    | "combobox-trigger"
    | "combobox-value"
    | "combobox-value-icon"
    | "combobox-content"
    | "combobox-list"
    | "combobox-item"
    | "combobox-item-text"
    | "combobox-item-indicator"
    | "combobox-item-icon"
    | "combobox-group"
    | "combobox-group-label"
    | "combobox-separator"
    | "combobox-clear"
    | "combobox-empty"
    | "combobox-create"
    | "combobox-status"
    | "combobox-select-all"
    | "combobox-arrow"
    | "combobox-chips"
    | "combobox-chip"
    | "combobox-chip-remove"
    | "combobox-chips-overflow",
): HTMLElement {
  el.setAttribute("data-fluent", part);
  return el;
}
