import { Directive, input } from "@angular/core";
import {
  Select as UiSelect,
  SelectClear as UiSelectClear,
  SelectContent as UiSelectContent,
  SelectEmpty as UiSelectEmpty,
  SelectGroup as UiSelectGroup,
  SelectGroupLabel as UiSelectGroupLabel,
  SelectItem as UiSelectItem,
  SelectItemIndicator as UiSelectItemIndicator,
  SelectItemText as UiSelectItemText,
  SelectLabel as UiSelectLabel,
  SelectList as UiSelectList,
  SelectSeparator as UiSelectSeparator,
  SelectTrigger as UiSelectTrigger,
  SelectValue as UiSelectValue,
  createSelectController,
} from "@ui-sdk/angular/select";

export type DropdownAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DropdownSize = "small" | "medium" | "large";

export { UiSelect as Dropdown, createSelectController as createDropdownController };

@Directive({
  selector: "[fluentDropdownLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectLabel }],
  host: { "[attr.data-fluent]": "'dropdown-label'" },
})
export class DropdownLabel {}

@Directive({
  selector: "[fluentDropdownTrigger]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSelectTrigger,
      inputs: ["disabled", "controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'dropdown-trigger'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class DropdownTrigger {
  readonly appearance = input<DropdownAppearance>("outline");
  readonly size = input<DropdownSize>("medium");
}

@Directive({
  selector: "[fluentDropdownValue]",
  standalone: true,
  hostDirectives: [
    { directive: UiSelectValue, inputs: ["placeholder", "maxLabels", "getMoreLabel"] },
  ],
  host: { "[attr.data-fluent]": "'dropdown-value'" },
})
export class DropdownValue {}

@Directive({
  selector: "[fluentDropdownContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSelectContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "alignItemWithTrigger",
        "initialFocus",
        "finalFocus",
        "container",
        "keepMounted",
      ],
    },
  ],
  host: { "[attr.data-fluent]": "'dropdown-content'" },
})
export class DropdownContent {}

@Directive({
  selector: "[fluentDropdownList]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectList }],
  host: { "[attr.data-fluent]": "'dropdown-list'" },
})
export class DropdownList {}

@Directive({
  selector: "[fluentDropdownOption]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSelectItem,
      inputs: ["value", "label", "disabled", "index"],
    },
  ],
  host: { "[attr.data-fluent]": "'dropdown-option'" },
})
export class DropdownOption {}

@Directive({
  selector: "[fluentDropdownOptionText]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectItemText }],
  host: { "[attr.data-fluent]": "'dropdown-option-text'" },
})
export class DropdownOptionText {}

@Directive({
  selector: "[fluentDropdownOptionIndicator]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectItemIndicator, inputs: ["keepMounted"] }],
  host: { "[attr.data-fluent]": "'dropdown-option-indicator'" },
})
export class DropdownOptionIndicator {}

@Directive({
  selector: "[fluentDropdownOptionGroup]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectGroup }],
  host: { "[attr.data-fluent]": "'dropdown-option-group'" },
})
export class DropdownOptionGroup {}

@Directive({
  selector: "[fluentDropdownOptionGroupLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectGroupLabel }],
  host: { "[attr.data-fluent]": "'dropdown-option-group-label'" },
})
export class DropdownOptionGroupLabel {}

@Directive({
  selector: "[fluentDropdownSeparator]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectSeparator }],
  host: { "[attr.data-fluent]": "'dropdown-separator'" },
})
export class DropdownSeparator {}

@Directive({
  selector: "[fluentDropdownClear]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectClear, inputs: ["keepMounted"] }],
  host: { "[attr.data-fluent]": "'dropdown-clear'" },
})
export class DropdownClear {}

@Directive({
  selector: "[fluentDropdownEmpty]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectEmpty }],
  host: { "[attr.data-fluent]": "'dropdown-empty'" },
})
export class DropdownEmpty {}
