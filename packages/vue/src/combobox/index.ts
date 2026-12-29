import { type Component, defineComponent, h, type PropType } from "vue";
import {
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
  ComboboxLabel as UiComboboxLabel,
  ComboboxList as UiComboboxList,
  ComboboxSelectAll as UiComboboxSelectAll,
  ComboboxSeparator as UiComboboxSeparator,
  ComboboxStatus as UiComboboxStatus,
  ComboboxTrigger as UiComboboxTrigger,
  ComboboxValue as UiComboboxValue,
  ComboboxValueIcon as UiComboboxValueIcon,
} from "@ui-sdk/vue/combobox";

export { Combobox, ComboboxItems, createComboboxController } from "@ui-sdk/vue/combobox";

export type ComboboxAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type ComboboxSize = "small" | "medium" | "large";

function wrapSimple(name: string, Comp: Component, fluentTag: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(Comp, { ...attrs, "data-fluent": fluentTag }, slots);
    },
  });
}

export const ComboboxLabel = wrapSimple("FluentComboboxLabel", UiComboboxLabel, "combobox-label");

export const ComboboxInput = defineComponent({
  name: "FluentComboboxInput",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<ComboboxAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<ComboboxSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiComboboxInput,
        {
          ...attrs,
          "data-fluent": "combobox-input",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const ComboboxTrigger = wrapSimple(
  "FluentComboboxTrigger",
  UiComboboxTrigger,
  "combobox-trigger",
);
export const ComboboxValue = wrapSimple("FluentComboboxValue", UiComboboxValue, "combobox-value");
export const ComboboxValueIcon = wrapSimple(
  "FluentComboboxValueIcon",
  UiComboboxValueIcon,
  "combobox-value-icon",
);
export const ComboboxContent = wrapSimple(
  "FluentComboboxContent",
  UiComboboxContent,
  "combobox-content",
);
export const ComboboxList = wrapSimple("FluentComboboxList", UiComboboxList, "combobox-list");
export const ComboboxItem = wrapSimple("FluentComboboxItem", UiComboboxItem, "combobox-item");
export const ComboboxItemText = wrapSimple(
  "FluentComboboxItemText",
  UiComboboxItemText,
  "combobox-item-text",
);
export const ComboboxItemIndicator = wrapSimple(
  "FluentComboboxItemIndicator",
  UiComboboxItemIndicator,
  "combobox-item-indicator",
);
export const ComboboxItemIcon = wrapSimple(
  "FluentComboboxItemIcon",
  UiComboboxItemIcon,
  "combobox-item-icon",
);
export const ComboboxGroup = wrapSimple("FluentComboboxGroup", UiComboboxGroup, "combobox-group");
export const ComboboxGroupLabel = wrapSimple(
  "FluentComboboxGroupLabel",
  UiComboboxGroupLabel,
  "combobox-group-label",
);
export const ComboboxSeparator = wrapSimple(
  "FluentComboboxSeparator",
  UiComboboxSeparator,
  "combobox-separator",
);
export const ComboboxClear = wrapSimple("FluentComboboxClear", UiComboboxClear, "combobox-clear");
export const ComboboxEmpty = wrapSimple("FluentComboboxEmpty", UiComboboxEmpty, "combobox-empty");
export const ComboboxCreate = wrapSimple(
  "FluentComboboxCreate",
  UiComboboxCreate,
  "combobox-create",
);
export const ComboboxStatus = wrapSimple(
  "FluentComboboxStatus",
  UiComboboxStatus,
  "combobox-status",
);
export const ComboboxSelectAll = wrapSimple(
  "FluentComboboxSelectAll",
  UiComboboxSelectAll,
  "combobox-select-all",
);
export const ComboboxArrow = wrapSimple("FluentComboboxArrow", UiComboboxArrow, "combobox-arrow");
export const ComboboxChips = wrapSimple("FluentComboboxChips", UiComboboxChips, "combobox-chips");
export const ComboboxChip = wrapSimple("FluentComboboxChip", UiComboboxChip, "combobox-chip");
export const ComboboxChipRemove = wrapSimple(
  "FluentComboboxChipRemove",
  UiComboboxChipRemove,
  "combobox-chip-remove",
);
export const ComboboxChipsOverflow = wrapSimple(
  "FluentComboboxChipsOverflow",
  UiComboboxChipsOverflow,
  "combobox-chips-overflow",
);
