import "@ui-sdk/web/button"

export type ButtonAppearance =
  | "secondary"
  | "primary"
  | "outline"
  | "subtle"
  | "transparent"
export type ButtonSize = "small" | "medium" | "large"
export type ButtonShape = "rounded" | "circular" | "square"

export interface FluentButtonOptions {
  appearance?: ButtonAppearance
  size?: ButtonSize
  shape?: ButtonShape
  iconOnly?: boolean
}

export function applyFluentButton(
  button: HTMLElement,
  options: FluentButtonOptions = {}
): void {
  button.setAttribute("data-fluent", "button")
  button.setAttribute("data-appearance", options.appearance ?? "secondary")
  button.setAttribute("data-size", options.size ?? "medium")
  button.setAttribute("data-shape", options.shape ?? "rounded")
  if (options.iconOnly) {
    button.setAttribute("data-icon-only", "true")
  } else {
    button.removeAttribute("data-icon-only")
  }
}
