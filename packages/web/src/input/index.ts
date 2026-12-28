import "@ui-sdk/web/input"

export type InputAppearance =
  | "outline"
  | "underline"
  | "filled-darker"
  | "filled-lighter"
export type InputSize = "small" | "medium" | "large"

export interface FluentInputOptions {
  appearance?: InputAppearance
  size?: InputSize
}

export function applyFluentInput(
  input: HTMLElement,
  options: FluentInputOptions = {}
): void {
  input.setAttribute("data-fluent", "input")
  input.setAttribute("data-appearance", options.appearance ?? "outline")
  input.setAttribute("data-size", options.size ?? "medium")
}
