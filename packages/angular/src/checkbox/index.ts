import { Directive, input } from "@angular/core"
import {
  Checkbox as UiCheckbox,
  CheckboxGroup,
  CheckboxIndicator,
} from "@ui-sdk/angular/checkbox"

export type CheckboxShape = "square" | "circular"
export type CheckboxSize = "medium" | "large"

@Directive({
  selector: "[fluentCheckbox]",
  exportAs: "fluentCheckbox",
  hostDirectives: [
    {
      directive: UiCheckbox,
      inputs: [
        "checked",
        "defaultChecked",
        "disabled",
        "readOnly",
        "required",
        "name",
        "value",
        "form",
        "parent",
      ],
      outputs: ["checkedChange", "beforeCheckedChange"],
    },
  ],
  host: {
    "data-fluent": "checkbox",
    "[attr.data-shape]": "shape()",
    "[attr.data-size]": "size()",
  },
})
export class Checkbox {
  readonly shape = input<CheckboxShape>("square")
  readonly size = input<CheckboxSize>("medium")
}

export { CheckboxGroup, CheckboxIndicator }
