import { Directive, input } from "@angular/core"
import { Button as UiButton } from "@ui-sdk/angular/button"

export type ButtonAppearance =
  | "secondary"
  | "primary"
  | "outline"
  | "subtle"
  | "transparent"
export type ButtonSize = "small" | "medium" | "large"
export type ButtonShape = "rounded" | "circular" | "square"

@Directive({
  selector: "[fluentButton]",
  exportAs: "fluentButton",
  hostDirectives: [
    {
      directive: UiButton,
      inputs: ["disabled", "focusableWhenDisabled", "pendingAnnouncement"],
      outputs: ["action"],
    },
  ],
  host: {
    "data-fluent": "button",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
    "[attr.data-shape]": "shape()",
    "[attr.data-icon-only]": "iconOnly() ? 'true' : null",
  },
})
export class Button {
  readonly appearance = input<ButtonAppearance>("secondary")
  readonly size = input<ButtonSize>("medium")
  readonly shape = input<ButtonShape>("rounded")
  readonly iconOnly = input<boolean>(false)
}
