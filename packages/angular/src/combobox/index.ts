import { Directive, input } from "@angular/core";
import {
  Combobox as UiCombobox,
  ComboboxArrow as UiComboboxArrow,
  ComboboxChip as UiComboboxChip,
  ComboboxChipRemove as UiComboboxChipRemove,
  ComboboxChips as UiComboboxChips,
  ComboboxChipsOverflow as UiComboboxChipsOverflow,
  ComboboxClear as UiComboboxClear,
  ComboboxContent as UiComboboxContent,
  ComboboxCreate as UiComboboxCreate,
  ComboboxEmpty as UiComboboxEmpty,
  ComboboxGroup as UiComboboxGroup,
  ComboboxGroupLabel as UiComboboxGroupLabel,
  ComboboxInput as UiComboboxInput,
  ComboboxItem as UiComboboxItem,
  ComboboxItemIcon as UiComboboxItemIcon,
  ComboboxItemIndicator as UiComboboxItemIndicator,
  ComboboxItemText as UiComboboxItemText,
  ComboboxItems,
  ComboboxLabel as UiComboboxLabel,
  ComboboxList as UiComboboxList,
  ComboboxSelectAll as UiComboboxSelectAll,
  ComboboxSeparator as UiComboboxSeparator,
  ComboboxStatus as UiComboboxStatus,
  ComboboxTrigger as UiComboboxTrigger,
  ComboboxValue as UiComboboxValue,
  ComboboxValueIcon as UiComboboxValueIcon,
  createComboboxController,
} from "@ui-sdk/angular/combobox";

export type ComboboxAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type ComboboxSize = "small" | "medium" | "large";

export {
  UiCombobox as Combobox,
  ComboboxItems,
  createComboboxController,
};

@Directive({
  selector: "[fluentComboboxLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxLabel }],
  host: { "[attr.data-fluent]": "'combobox-label'" },
})
export class ComboboxLabel {}

@Directive({
  selector: "[fluentComboboxInput]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxInput }],
  host: {
    "[attr.data-fluent]": "'combobox-input'",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class ComboboxInput {
  readonly appearance = input<ComboboxAppearance>("outline");
  readonly size = input<ComboboxSize>("medium");
}

@Directive({
  selector: "[fluentComboboxTrigger]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxTrigger }],
  host: { "[attr.data-fluent]": "'combobox-trigger'" },
})
export class ComboboxTrigger {}

@Directive({
  selector: "[fluentComboboxValue]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxValue, inputs: ["maxLabels", "getMoreLabel"] }],
  host: { "[attr.data-fluent]": "'combobox-value'" },
})
export class ComboboxValue {}

@Directive({
  selector: "[fluentComboboxValueIcon]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxValueIcon }],
  host: { "[attr.data-fluent]": "'combobox-value-icon'" },
})
export class ComboboxValueIcon {}

@Directive({
  selector: "[fluentComboboxContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiComboboxContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "container",
        "keepMounted",
      ],
    },
  ],
  host: { "[attr.data-fluent]": "'combobox-content'" },
})
export class ComboboxContent {}

@Directive({
  selector: "[fluentComboboxList]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxList }],
  host: { "[attr.data-fluent]": "'combobox-list'" },
})
export class ComboboxList {}

@Directive({
  selector: "[fluentComboboxItem]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiComboboxItem,
      inputs: ["value", "label", "keywords", "disabled", "index"],
    },
  ],
  host: { "[attr.data-fluent]": "'combobox-item'" },
})
export class ComboboxItem {}

@Directive({
  selector: "[fluentComboboxItemText]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxItemText }],
  host: { "[attr.data-fluent]": "'combobox-item-text'" },
})
export class ComboboxItemText {}

@Directive({
  selector: "[fluentComboboxItemIndicator]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxItemIndicator, inputs: ["keepMounted"] }],
  host: { "[attr.data-fluent]": "'combobox-item-indicator'" },
})
export class ComboboxItemIndicator {}

@Directive({
  selector: "[fluentComboboxItemIcon]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxItemIcon, inputs: ["mirror"] }],
  host: { "[attr.data-fluent]": "'combobox-item-icon'" },
})
export class ComboboxItemIcon {}

@Directive({
  selector: "[fluentComboboxGroup]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxGroup }],
  host: { "[attr.data-fluent]": "'combobox-group'" },
})
export class ComboboxGroup {}

@Directive({
  selector: "[fluentComboboxGroupLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxGroupLabel }],
  host: { "[attr.data-fluent]": "'combobox-group-label'" },
})
export class ComboboxGroupLabel {}

@Directive({
  selector: "[fluentComboboxSeparator]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxSeparator }],
  host: { "[attr.data-fluent]": "'combobox-separator'" },
})
export class ComboboxSeparator {}

@Directive({
  selector: "[fluentComboboxClear]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxClear, inputs: ["keepMounted"] }],
  host: { "[attr.data-fluent]": "'combobox-clear'" },
})
export class ComboboxClear {}

@Directive({
  selector: "[fluentComboboxEmpty]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxEmpty }],
  host: { "[attr.data-fluent]": "'combobox-empty'" },
})
export class ComboboxEmpty {}

@Directive({
  selector: "[fluentComboboxCreate]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxCreate, inputs: ["minLength"] }],
  host: { "[attr.data-fluent]": "'combobox-create'" },
})
export class ComboboxCreate {}

@Directive({
  selector: "[fluentComboboxStatus]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxStatus }],
  host: { "[attr.data-fluent]": "'combobox-status'" },
})
export class ComboboxStatus {}

@Directive({
  selector: "[fluentComboboxSelectAll]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxSelectAll }],
  host: { "[attr.data-fluent]": "'combobox-select-all'" },
})
export class ComboboxSelectAll {}

@Directive({
  selector: "[fluentComboboxArrow]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxArrow }],
  host: { "[attr.data-fluent]": "'combobox-arrow'" },
})
export class ComboboxArrow {}

@Directive({
  selector: "[fluentComboboxChips]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxChips }],
  host: { "[attr.data-fluent]": "'combobox-chips'" },
})
export class ComboboxChips {}

@Directive({
  selector: "[fluentComboboxChip]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxChip, inputs: ["value"] }],
  host: { "[attr.data-fluent]": "'combobox-chip'" },
})
export class ComboboxChip {}

@Directive({
  selector: "[fluentComboboxChipRemove]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxChipRemove }],
  host: { "[attr.data-fluent]": "'combobox-chip-remove'" },
})
export class ComboboxChipRemove {}

@Directive({
  selector: "[fluentComboboxChipsOverflow]",
  standalone: true,
  hostDirectives: [{ directive: UiComboboxChipsOverflow }],
  host: { "[attr.data-fluent]": "'combobox-chips-overflow'" },
})
export class ComboboxChipsOverflow {}
