import { Directive, input } from "@angular/core"
import {
  Input as UiInput,
  InputClear,
  InputGroup,
} from "@ui-sdk/angular/input"

export type InputAppearance =
  | "outline"
  | "underline"
  | "filled-darker"
  | "filled-lighter"
export type InputSize = "small" | "medium" | "large"

@Directive({
  selector: "[fluentInput]",
  exportAs: "fluentInput",
  hostDirectives: [
    {
      directive: UiInput,
      inputs: ["value", "defaultValue", "disabled", "readOnly", "required"],
      outputs: ["valueChange", "beforeValueChange"],
    },
  ],
  host: {
    "data-fluent": "input",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class Input {
  readonly appearance = input<InputAppearance>("outline")
  readonly size = input<InputSize>("medium")
}

export { InputClear, InputGroup }
