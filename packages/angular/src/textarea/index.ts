import { Directive, input } from "@angular/core";
import { Textarea as UiTextarea, createInputController } from "@ui-sdk/angular/textarea";

export type TextareaAppearance =
  | "outline"
  | "filled-darker"
  | "filled-lighter"
  | "filled-darker-shadow"
  | "filled-lighter-shadow";
export type TextareaSize = "small" | "medium" | "large";
export type TextareaResize = "none" | "horizontal" | "vertical" | "both";

@Directive({
  selector: "textarea[fluentTextarea]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTextarea,
      inputs: [
        "value",
        "defaultValue",
        "autoResize",
        "submitShortcut",
        "disabled",
        "readOnly",
        "required",
        "controller",
        "debug",
      ],
      outputs: ["valueChange", "beforeValueChange", "submit"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'textarea'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
    "[attr.data-resize]": "resize()",
  },
})
export class Textarea {
  readonly appearance = input<TextareaAppearance>("outline");
  readonly size = input<TextareaSize>("medium");
  readonly resize = input<TextareaResize>("none");
}

export { createInputController };
export type {
  InputController,
  TextareaOptions,
  TextareaPrimitive,
  TextareaState,
  TextareaSubmit,
  TextareaSubmitDetails,
  TextareaValueChange,
} from "@ui-sdk/angular/textarea";
