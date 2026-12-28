import { Directive, input } from "@angular/core";
import {
  NumberInput as UiNumberInput,
  NumberInputControl as UiNumberInputControl,
  NumberInputDecrement as UiNumberInputDecrement,
  NumberInputGroup as UiNumberInputGroup,
  NumberInputIncrement as UiNumberInputIncrement,
  NumberInputScrubArea as UiNumberInputScrubArea,
  NumberInputScrubAreaCursor as UiNumberInputScrubAreaCursor,
  createNumberInputController,
} from "@ui-sdk/angular/number-input";

export type SpinButtonAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SpinButtonSize = "small" | "medium";

@Directive({
  selector: "[fluentSpinButton]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiNumberInput,
      inputs: [
        "debug",
        "value",
        "defaultValue",
        "min",
        "max",
        "step",
        "largeStep",
        "smallStep",
        "format",
        "locale",
        "wheel",
        "disabled",
        "readOnly",
        "required",
        "name",
        "form",
        "controller",
      ],
      outputs: ["valueChange", "beforeValueChange", "valueCommit"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'spin-button'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class SpinButton {
  readonly appearance = input<SpinButtonAppearance>("outline");
  readonly size = input<SpinButtonSize>("medium");
}

@Directive({
  selector: "[fluentSpinButtonGroup]",
  standalone: true,
  hostDirectives: [{ directive: UiNumberInputGroup }],
  host: { "[attr.data-fluent]": "'spin-button-group'" },
})
export class SpinButtonGroup {}

@Directive({
  selector: "input[fluentSpinButtonInput]",
  standalone: true,
  hostDirectives: [{ directive: UiNumberInputControl }],
  host: { "[attr.data-fluent]": "'spin-button-input'" },
})
export class SpinButtonInput {}

@Directive({
  selector: "[fluentSpinButtonIncrement]",
  standalone: true,
  hostDirectives: [{ directive: UiNumberInputIncrement, inputs: ["disabled"] }],
  host: { "[attr.data-fluent]": "'spin-button-increment'" },
})
export class SpinButtonIncrement {}

@Directive({
  selector: "[fluentSpinButtonDecrement]",
  standalone: true,
  hostDirectives: [{ directive: UiNumberInputDecrement, inputs: ["disabled"] }],
  host: { "[attr.data-fluent]": "'spin-button-decrement'" },
})
export class SpinButtonDecrement {}

@Directive({
  selector: "[fluentSpinButtonScrubArea]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiNumberInputScrubArea,
      inputs: ["orientation", "pixelsPerStep", "controller"],
    },
  ],
  host: { "[attr.data-fluent]": "'spin-button-scrub-area'" },
})
export class SpinButtonScrubArea {}

@Directive({
  selector: "[fluentSpinButtonScrubAreaCursor]",
  standalone: true,
  hostDirectives: [{ directive: UiNumberInputScrubAreaCursor }],
  host: { "[attr.data-fluent]": "'spin-button-scrub-area-cursor'" },
})
export class SpinButtonScrubAreaCursor {}

export { createNumberInputController as createSpinButtonController };
export type {
  NumberInputApi,
  NumberInputButtonProps,
  NumberInputButtonState,
  NumberInputChangeOptions,
  NumberInputController,
  NumberInputOptions,
  NumberInputPrimitive,
  NumberInputScrubAreaProps,
  NumberInputState,
  NumberInputValueChange,
  NumberInputValueChangeReason,
  NumberInputValueCommit,
} from "@ui-sdk/angular/number-input";
