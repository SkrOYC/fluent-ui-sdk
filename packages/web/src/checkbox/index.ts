import "@ui-sdk/web/checkbox";

export type CheckboxShape = "square" | "circular";
export type CheckboxSize = "medium" | "large";

export interface FluentCheckboxOptions {
  shape?: CheckboxShape;
  size?: CheckboxSize;
  indeterminate?: boolean;
}

export function applyFluentCheckbox(
  checkbox: HTMLElement,
  options: FluentCheckboxOptions = {},
): void {
  checkbox.setAttribute("data-fluent", "checkbox");
  checkbox.setAttribute("data-shape", options.shape ?? "square");
  checkbox.setAttribute("data-size", options.size ?? "medium");
  if (options.indeterminate === true) {
    checkbox.setAttribute("checked", "indeterminate");
  } else if (
    options.indeterminate === false &&
    checkbox.getAttribute("checked") === "indeterminate"
  ) {
    checkbox.removeAttribute("checked");
  }
}
