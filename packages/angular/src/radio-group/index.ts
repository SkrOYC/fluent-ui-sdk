import { Directive, input } from "@angular/core";
import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
  createRadioGroupController,
} from "@ui-sdk/angular/radio";

export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

@Directive({
  selector: "[fluentRadioGroup]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiRadioGroup,
      inputs: [
        "value",
        "defaultValue",
        "disabled",
        "readOnly",
        "required",
        "name",
        "form",
        "loop",
        "controller",
        "debug",
      ],
      outputs: ["valueChange", "beforeValueChange"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'radio-group'",
    "[attr.data-layout]": "layout()",
  },
})
export class RadioGroup {
  readonly layout = input<RadioGroupLayout>("vertical");
}

@Directive({
  selector: "[fluentRadio]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiRadio,
      inputs: ["value", "disabled"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'radio'",
  },
})
export class Radio {}

export { RadioIndicator, createRadioGroupController };
export type {
  RadioGroupApi,
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupOptions,
  RadioGroupPrimitive,
  RadioGroupState,
  RadioGroupValueChange,
  RadioGroupValueChangeReason,
  RadioIndicatorProps,
  RadioIndicatorState,
  RadioProps,
  RadioState,
} from "@ui-sdk/angular/radio";
