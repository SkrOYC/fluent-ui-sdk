import { Directive, input } from "@angular/core";
import {
  Select as UiSelect,
  SelectArrow as UiSelectArrow,
  SelectClear as UiSelectClear,
  SelectContent as UiSelectContent,
  SelectEmpty as UiSelectEmpty,
  SelectGroup as UiSelectGroup,
  SelectGroupLabel as UiSelectGroupLabel,
  SelectInput as UiSelectInput,
  SelectItem as UiSelectItem,
  SelectItemIcon as UiSelectItemIcon,
  SelectItemIndicator as UiSelectItemIndicator,
  SelectItemText as UiSelectItemText,
  SelectItems,
  SelectLabel as UiSelectLabel,
  SelectList as UiSelectList,
  SelectScrollDownArrow as UiSelectScrollDownArrow,
  SelectScrollUpArrow as UiSelectScrollUpArrow,
  SelectSelectAll as UiSelectSelectAll,
  SelectSeparator as UiSelectSeparator,
  SelectStatus as UiSelectStatus,
  SelectTrigger as UiSelectTrigger,
  SelectValue as UiSelectValue,
  SelectValueIcon as UiSelectValueIcon,
  createSelectController,
} from "@ui-sdk/angular/select";

export type SelectAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SelectSize = "small" | "medium" | "large";

export { UiSelect as Select, SelectItems, createSelectController };

@Directive({
  selector: "[fluentSelectLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectLabel }],
  host: { "[attr.data-fluent]": "'select-label'" },
})
export class SelectLabel {}

@Directive({
  selector: "[fluentSelectTrigger]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSelectTrigger,
      inputs: ["disabled", "controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'select-trigger'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class SelectTrigger {
  readonly appearance = input<SelectAppearance>("outline");
  readonly size = input<SelectSize>("medium");
}

@Directive({
  selector: "[fluentSelectValue]",
  standalone: true,
  hostDirectives: [
    { directive: UiSelectValue, inputs: ["placeholder", "maxLabels", "getMoreLabel"] },
  ],
  host: { "[attr.data-fluent]": "'select-value'" },
})
export class SelectValue {}

@Directive({
  selector: "[fluentSelectValueIcon]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectValueIcon }],
  host: { "[attr.data-fluent]": "'select-value-icon'" },
})
export class SelectValueIcon {}

@Directive({
  selector: "[fluentSelectContent]",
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
  host: { "[attr.data-fluent]": "'select-content'" },
})
export class SelectContent {}

@Directive({
  selector: "[fluentSelectList]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectList }],
  host: { "[attr.data-fluent]": "'select-list'" },
})
export class SelectList {}

@Directive({
  selector: "[fluentSelectItem]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiSelectItem,
      inputs: ["value", "label", "disabled", "index"],
    },
  ],
  host: { "[attr.data-fluent]": "'select-item'" },
})
export class SelectItem {}

@Directive({
  selector: "[fluentSelectItemText]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectItemText }],
  host: { "[attr.data-fluent]": "'select-item-text'" },
})
export class SelectItemText {}

@Directive({
  selector: "[fluentSelectItemIndicator]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectItemIndicator, inputs: ["keepMounted"] }],
  host: { "[attr.data-fluent]": "'select-item-indicator'" },
})
export class SelectItemIndicator {}

@Directive({
  selector: "[fluentSelectItemIcon]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectItemIcon, inputs: ["mirror"] }],
  host: { "[attr.data-fluent]": "'select-item-icon'" },
})
export class SelectItemIcon {}

@Directive({
  selector: "[fluentSelectGroup]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectGroup }],
  host: { "[attr.data-fluent]": "'select-group'" },
})
export class SelectGroup {}

@Directive({
  selector: "[fluentSelectGroupLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectGroupLabel }],
  host: { "[attr.data-fluent]": "'select-group-label'" },
})
export class SelectGroupLabel {}

@Directive({
  selector: "[fluentSelectSeparator]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectSeparator }],
  host: { "[attr.data-fluent]": "'select-separator'" },
})
export class SelectSeparator {}

@Directive({
  selector: "[fluentSelectClear]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectClear, inputs: ["keepMounted"] }],
  host: { "[attr.data-fluent]": "'select-clear'" },
})
export class SelectClear {}

@Directive({
  selector: "[fluentSelectEmpty]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectEmpty }],
  host: { "[attr.data-fluent]": "'select-empty'" },
})
export class SelectEmpty {}

@Directive({
  selector: "[fluentSelectInput]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectInput }],
  host: { "[attr.data-fluent]": "'select-input'" },
})
export class SelectInput {}

@Directive({
  selector: "[fluentSelectStatus]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectStatus }],
  host: { "[attr.data-fluent]": "'select-status'" },
})
export class SelectStatus {}

@Directive({
  selector: "[fluentSelectSelectAll]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectSelectAll }],
  host: { "[attr.data-fluent]": "'select-select-all'" },
})
export class SelectSelectAll {}

@Directive({
  selector: "[fluentSelectArrow]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectArrow }],
  host: { "[attr.data-fluent]": "'select-arrow'" },
})
export class SelectArrow {}

@Directive({
  selector: "[fluentSelectScrollUpArrow]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectScrollUpArrow }],
  host: { "[attr.data-fluent]": "'select-scroll-up-arrow'" },
})
export class SelectScrollUpArrow {}

@Directive({
  selector: "[fluentSelectScrollDownArrow]",
  standalone: true,
  hostDirectives: [{ directive: UiSelectScrollDownArrow }],
  host: { "[attr.data-fluent]": "'select-scroll-down-arrow'" },
})
export class SelectScrollDownArrow {}
