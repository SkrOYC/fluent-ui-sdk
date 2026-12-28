import {
  Menu,
  MenuArrow as UiMenuArrow,
  MenuCheckboxItem as UiMenuCheckboxItem,
  MenuContent as UiMenuContent,
  MenuContextTrigger,
  MenuGroup as UiMenuGroup,
  MenuGroupLabel as UiMenuGroupLabel,
  MenuItem as UiMenuItem,
  MenuItemIcon as UiMenuItemIcon,
  MenuItemIndicator as UiMenuItemIndicator,
  MenuItems,
  MenuRadioGroup,
  MenuRadioItem as UiMenuRadioItem,
  MenuSeparator as UiMenuSeparator,
  MenuShortcut as UiMenuShortcut,
  MenuSub,
  MenuSubContent as UiMenuSubContent,
  MenuSubTrigger as UiMenuSubTrigger,
  MenuTrigger,
  createMenuController,
} from "@ui-sdk/vue/menu";
import { defineComponent, h } from "vue";

export const MenuContent = defineComponent({
  name: "FluentMenuContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiMenuContent, { ...attrs, "data-fluent": "menu-content" }, slots);
  },
});

export const MenuSubContent = defineComponent({
  name: "FluentMenuSubContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiMenuSubContent, { ...attrs, "data-fluent": "menu-sub-content" }, slots);
  },
});

export const MenuItem = defineComponent({
  name: "FluentMenuItem",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiMenuItem, { ...attrs, "data-fluent": "menu-item" }, slots);
  },
});

export const MenuCheckboxItem = defineComponent({
  name: "FluentMenuCheckboxItem",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiMenuCheckboxItem,
        { ...attrs, value: props.value, "data-fluent": "menu-checkbox-item" },
        slots,
      );
  },
});

export const MenuRadioItem = defineComponent({
  name: "FluentMenuRadioItem",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiMenuRadioItem,
        { ...attrs, value: props.value, "data-fluent": "menu-radio-item" },
        slots,
      );
  },
});

export const MenuSubTrigger = defineComponent({
  name: "FluentMenuSubTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiMenuSubTrigger, { ...attrs, "data-fluent": "menu-sub-trigger" }, slots);
  },
});

export const MenuGroup = defineComponent({
  name: "FluentMenuGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiMenuGroup, { ...attrs, "data-fluent": "menu-group" }, slots);
  },
});

export const MenuGroupLabel = defineComponent({
  name: "FluentMenuGroupLabel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiMenuGroupLabel, { ...attrs, "data-fluent": "menu-group-label" }, slots);
  },
});

export const MenuSeparator = defineComponent({
  name: "FluentMenuSeparator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiMenuSeparator, { ...attrs, "data-fluent": "menu-separator" }, slots);
  },
});

export const MenuShortcut = defineComponent({
  name: "FluentMenuShortcut",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiMenuShortcut, { ...attrs, "data-fluent": "menu-shortcut" }, slots);
  },
});

export const MenuItemIndicator = defineComponent({
  name: "FluentMenuItemIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiMenuItemIndicator,
        { ...attrs, "data-fluent": "menu-item-indicator" },
        slots,
      );
  },
});

export const MenuItemIcon = defineComponent({
  name: "FluentMenuItemIcon",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiMenuItemIcon, { ...attrs, "data-fluent": "menu-item-icon" }, slots);
  },
});

export const MenuArrow = defineComponent({
  name: "FluentMenuArrow",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiMenuArrow, { ...attrs, "data-fluent": "menu-arrow" }, slots);
  },
});

export {
  Menu,
  MenuContextTrigger,
  MenuItems,
  MenuRadioGroup,
  MenuSub,
  MenuTrigger,
  createMenuController,
};
export type {
  MenuActionDetails,
  MenuApi,
  MenuArrowState,
  MenuCheckboxItemProps,
  MenuCheckboxItemState,
  MenuCheckedChangeDetails,
  MenuCheckedChangeReason,
  MenuContentProps,
  MenuContentState,
  MenuContextTriggerProps,
  MenuContextTriggerState,
  MenuController,
  MenuData,
  MenuDataItem,
  MenuDismissReason,
  MenuFinalFocus,
  MenuItemIconProps,
  MenuItemIconState,
  MenuItemIndicatorProps,
  MenuItemIndicatorState,
  MenuItemProps,
  MenuItemState,
  MenuOpenChangeReason,
  MenuOpenOptions,
  MenuOptions,
  MenuPayloadChangeReason,
  MenuPrimitive,
  MenuRadioGroupProps,
  MenuRadioGroupState,
  MenuRadioItemProps,
  MenuRadioItemState,
  MenuSubTriggerProps,
  MenuTriggerProps,
  MenuTriggerState,
  MenuValueChangeDetails,
  MenuValueChangeReason,
} from "@ui-sdk/vue/menu";
