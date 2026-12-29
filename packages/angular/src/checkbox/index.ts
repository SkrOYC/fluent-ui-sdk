import { Directive, effect, inject, input } from "@angular/core";
import { Checkbox as UiCheckbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/angular/checkbox";

export type CheckboxShape = "square" | "circular";
export type CheckboxSize = "medium" | "large";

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
  readonly shape = input<CheckboxShape>("square");
  readonly size = input<CheckboxSize>("medium");
  readonly indeterminate = input<boolean | undefined>(undefined);
  private readonly uiCheckbox = inject(UiCheckbox, { self: true });
  private appliedIndeterminate = false;

  constructor() {
    effect(() => {
      const ind = this.indeterminate();
      if (ind === true) {
        this.appliedIndeterminate = true;
        this.uiCheckbox.handle.api.setChecked("indeterminate");
      } else if (ind === false && this.appliedIndeterminate) {
        this.appliedIndeterminate = false;
        const explicitChecked = this.uiCheckbox.checked();
        this.uiCheckbox.handle.api.setChecked(explicitChecked ?? false);
      }
    });
  }
}

export { CheckboxGroup, CheckboxIndicator };
