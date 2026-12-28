import "@ui-sdk/web/switch"

export type SwitchLabelPosition = "after" | "before" | "above"

export interface FluentSwitchOptions {
  labelPosition?: SwitchLabelPosition
}

export function applyFluentSwitch(
  el: HTMLElement,
  options: FluentSwitchOptions = {}
): void {
  el.setAttribute("data-fluent", "switch")
  el.setAttribute("data-label-position", options.labelPosition ?? "after")
}
