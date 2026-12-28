import { Directive, input } from "@angular/core"
import { Toggle as UiToggle, ToggleGroup, ToggleIcon } from "@ui-sdk/angular/toggle"

export type ToggleButtonAppearance =
  | "secondary"
  | "primary"
  | "outline"
  | "subtle"
  | "transparent"
export type ToggleButtonSize = "small" | "medium" | "large"
export type ToggleButtonShape = "rounded" | "circular" | "square"

@Directive({
  selector: "[fluentToggleButton]",
  exportAs: "fluentToggleButton",
  hostDirectives: [
    {
      directive: UiToggle,
      inputs: [
        "pressed",
        "defaultPressed",
        "disabled",
        "focusableWhenDisabled",
        "value",
      ],
      outputs: ["pressedChange", "beforePressedChange"],
    },
  ],
  host: {
    "data-fluent": "toggle-button",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
    "[attr.data-shape]": "shape()",
    "[attr.data-icon-only]": "iconOnly() ? 'true' : null",
  },
})
export class ToggleButton {
  readonly appearance = input<ToggleButtonAppearance>("secondary")
  readonly size = input<ToggleButtonSize>("medium")
  readonly shape = input<ToggleButtonShape>("rounded")
  readonly iconOnly = input<boolean>(false)
}

export { ToggleGroup, ToggleIcon }
