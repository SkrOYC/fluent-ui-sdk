import "@ui-sdk/web/toggle";

export type ToggleButtonAppearance = "secondary" | "primary" | "outline" | "subtle" | "transparent";
export type ToggleButtonSize = "small" | "medium" | "large";
export type ToggleButtonShape = "rounded" | "circular" | "square";

export interface FluentToggleButtonOptions {
  appearance?: ToggleButtonAppearance;
  size?: ToggleButtonSize;
  shape?: ToggleButtonShape;
  iconOnly?: boolean;
}

export function applyFluentToggleButton(
  button: HTMLElement,
  options: FluentToggleButtonOptions = {},
): void {
  button.setAttribute("data-fluent", "toggle-button");
  button.setAttribute("data-appearance", options.appearance ?? "secondary");
  button.setAttribute("data-size", options.size ?? "medium");
  button.setAttribute("data-shape", options.shape ?? "rounded");
  if (options.iconOnly) {
    button.setAttribute("data-icon-only", "true");
  } else {
    button.removeAttribute("data-icon-only");
  }
}
