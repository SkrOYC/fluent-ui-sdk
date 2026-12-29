import { type Component, defineComponent, h, type PropType } from "vue";
import {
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
} from "@ui-sdk/vue/select";

export type SelectAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SelectSize = "small" | "medium" | "large";

export { Select, SelectItems, createSelectController } from "@ui-sdk/vue/select";

function wrapSimple(name: string, Comp: Component, fluentTag: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(Comp, { ...attrs, "data-fluent": fluentTag }, slots);
    },
  });
}

export const SelectLabel = wrapSimple("FluentSelectLabel", UiSelectLabel, "select-label");

export const SelectTrigger = defineComponent({
  name: "FluentSelectTrigger",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<SelectAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<SelectSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiSelectTrigger,
        {
          ...attrs,
          "data-fluent": "select-trigger",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const SelectValue = wrapSimple("FluentSelectValue", UiSelectValue, "select-value");
export const SelectValueIcon = wrapSimple(
  "FluentSelectValueIcon",
  UiSelectValueIcon,
  "select-value-icon",
);
export const SelectContent = wrapSimple("FluentSelectContent", UiSelectContent, "select-content");
export const SelectList = wrapSimple("FluentSelectList", UiSelectList, "select-list");
export const SelectItem = wrapSimple("FluentSelectItem", UiSelectItem, "select-item");
export const SelectItemText = wrapSimple(
  "FluentSelectItemText",
  UiSelectItemText,
  "select-item-text",
);
export const SelectItemIndicator = wrapSimple(
  "FluentSelectItemIndicator",
  UiSelectItemIndicator,
  "select-item-indicator",
);
export const SelectItemIcon = wrapSimple(
  "FluentSelectItemIcon",
  UiSelectItemIcon,
  "select-item-icon",
);
export const SelectGroup = wrapSimple("FluentSelectGroup", UiSelectGroup, "select-group");
export const SelectGroupLabel = wrapSimple(
  "FluentSelectGroupLabel",
  UiSelectGroupLabel,
  "select-group-label",
);
export const SelectSeparator = wrapSimple(
  "FluentSelectSeparator",
  UiSelectSeparator,
  "select-separator",
);
export const SelectClear = wrapSimple("FluentSelectClear", UiSelectClear, "select-clear");
export const SelectEmpty = wrapSimple("FluentSelectEmpty", UiSelectEmpty, "select-empty");
export const SelectInput = wrapSimple("FluentSelectInput", UiSelectInput, "select-input");
export const SelectStatus = wrapSimple("FluentSelectStatus", UiSelectStatus, "select-status");
export const SelectSelectAll = wrapSimple(
  "FluentSelectSelectAll",
  UiSelectSelectAll,
  "select-select-all",
);
export const SelectArrow = wrapSimple("FluentSelectArrow", UiSelectArrow, "select-arrow");
export const SelectScrollUpArrow = wrapSimple(
  "FluentSelectScrollUpArrow",
  UiSelectScrollUpArrow,
  "select-scroll-up-arrow",
);
export const SelectScrollDownArrow = wrapSimple(
  "FluentSelectScrollDownArrow",
  UiSelectScrollDownArrow,
  "select-scroll-down-arrow",
);
