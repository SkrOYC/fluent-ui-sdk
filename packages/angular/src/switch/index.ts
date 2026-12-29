import { Directive, input } from "@angular/core";
import { Switch as UiSwitch, SwitchThumb } from "@ui-sdk/angular/switch";

export type SwitchLabelPosition = "after" | "before" | "above";

@Directive({
  selector: "[fluentSwitch]",
  exportAs: "fluentSwitch",
  hostDirectives: [
    {
      directive: UiSwitch,
      inputs: [
        "checked",
        "defaultChecked",
        "disabled",
        "readOnly",
        "required",
        "name",
        "value",
        "form",
      ],
      outputs: ["checkedChange", "beforeCheckedChange"],
    },
  ],
  host: {
    "data-fluent": "switch",
    "[attr.data-label-position]": "labelPosition()",
  },
})
export class Switch {
  readonly labelPosition = input<SwitchLabelPosition>("after");
}

export { SwitchThumb };
