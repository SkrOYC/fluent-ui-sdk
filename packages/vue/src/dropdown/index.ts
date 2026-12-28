import { type Component, defineComponent, h, type PropType } from "vue";
import {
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
} from "@ui-sdk/vue/select";

export {
  Select as Dropdown,
  createSelectController as createDropdownController,
} from "@ui-sdk/vue/select";

export type DropdownAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DropdownSize = "small" | "medium" | "large";

function wrapSimple(name: string, Comp: Component, fluentTag: string) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => h(Comp, { ...attrs, "data-fluent": fluentTag }, slots);
    },
  });
}

export const DropdownLabel = wrapSimple("FluentDropdownLabel", UiSelectLabel, "dropdown-label");

export const DropdownTrigger = defineComponent({
  name: "FluentDropdownTrigger",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<DropdownAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<DropdownSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiSelectTrigger,
        {
          ...attrs,
          "data-fluent": "dropdown-trigger",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const DropdownValue = wrapSimple("FluentDropdownValue", UiSelectValue, "dropdown-value");
export const DropdownContent = wrapSimple(
  "FluentDropdownContent",
  UiSelectContent,
  "dropdown-content",
);
export const DropdownList = wrapSimple("FluentDropdownList", UiSelectList, "dropdown-list");
export const DropdownOption = wrapSimple("FluentDropdownOption", UiSelectItem, "dropdown-option");
export const DropdownOptionText = wrapSimple(
  "FluentDropdownOptionText",
  UiSelectItemText,
  "dropdown-option-text",
);
export const DropdownOptionIndicator = wrapSimple(
  "FluentDropdownOptionIndicator",
  UiSelectItemIndicator,
  "dropdown-option-indicator",
);
export const DropdownOptionGroup = wrapSimple(
  "FluentDropdownOptionGroup",
  UiSelectGroup,
  "dropdown-option-group",
);
export const DropdownOptionGroupLabel = wrapSimple(
  "FluentDropdownOptionGroupLabel",
  UiSelectGroupLabel,
  "dropdown-option-group-label",
);
export const DropdownSeparator = wrapSimple(
  "FluentDropdownSeparator",
  UiSelectSeparator,
  "dropdown-separator",
);
export const DropdownClear = wrapSimple("FluentDropdownClear", UiSelectClear, "dropdown-clear");
export const DropdownEmpty = wrapSimple("FluentDropdownEmpty", UiSelectEmpty, "dropdown-empty");
