import { Directive, input } from "@angular/core";
import { Separator as UiSeparator } from "@ui-sdk/angular/separator";

export type DividerAppearance = "default" | "strong" | "subtle" | "brand";
export type DividerAlignContent = "start" | "center" | "end";

@Directive({
  selector: "[fluentDivider]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSeparator,
      inputs: ["orientation", "decorative", "debug"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'divider'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-align-content]": "alignContent()",
    "[attr.data-inset]": "inset() ? 'true' : null",
  },
})
export class Divider {
  readonly appearance = input<DividerAppearance>("default");
  readonly alignContent = input<DividerAlignContent>("center");
  readonly inset = input<boolean>(false);
}

export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
} from "@ui-sdk/angular/separator";
