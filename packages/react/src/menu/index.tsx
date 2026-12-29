"use client";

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
} from "@ui-sdk/react/menu";
import type { ComponentProps } from "react";

export type MenuContentProps = ComponentProps<typeof UiMenuContent>;
export function MenuContent(props: MenuContentProps) {
  return <UiMenuContent {...props} data-fluent="menu-content" />;
}

export type MenuSubContentProps = ComponentProps<typeof UiMenuSubContent>;
export function MenuSubContent(props: MenuSubContentProps) {
  return <UiMenuSubContent {...props} data-fluent="menu-sub-content" />;
}

export type MenuItemProps = ComponentProps<typeof UiMenuItem>;
export function MenuItem(props: MenuItemProps) {
  return <UiMenuItem {...props} data-fluent="menu-item" />;
}

export type MenuCheckboxItemProps = ComponentProps<typeof UiMenuCheckboxItem>;
export function MenuCheckboxItem(props: MenuCheckboxItemProps) {
  return <UiMenuCheckboxItem {...props} data-fluent="menu-checkbox-item" />;
}

export type MenuRadioItemProps = ComponentProps<typeof UiMenuRadioItem>;
export function MenuRadioItem(props: MenuRadioItemProps) {
  return <UiMenuRadioItem {...props} data-fluent="menu-radio-item" />;
}

export type MenuSubTriggerProps = ComponentProps<typeof UiMenuSubTrigger>;
export function MenuSubTrigger(props: MenuSubTriggerProps) {
  return <UiMenuSubTrigger {...props} data-fluent="menu-sub-trigger" />;
}

export type MenuGroupProps = ComponentProps<typeof UiMenuGroup>;
export function MenuGroup(props: MenuGroupProps) {
  return <UiMenuGroup {...props} data-fluent="menu-group" />;
}

export type MenuGroupLabelProps = ComponentProps<typeof UiMenuGroupLabel>;
export function MenuGroupLabel(props: MenuGroupLabelProps) {
  return <UiMenuGroupLabel {...props} data-fluent="menu-group-label" />;
}

export type MenuSeparatorProps = ComponentProps<typeof UiMenuSeparator>;
export function MenuSeparator(props: MenuSeparatorProps) {
  return <UiMenuSeparator {...props} data-fluent="menu-separator" />;
}

export type MenuShortcutProps = ComponentProps<typeof UiMenuShortcut>;
export function MenuShortcut(props: MenuShortcutProps) {
  return <UiMenuShortcut {...props} data-fluent="menu-shortcut" />;
}

export type MenuItemIndicatorProps = ComponentProps<typeof UiMenuItemIndicator>;
export function MenuItemIndicator(props: MenuItemIndicatorProps) {
  return <UiMenuItemIndicator {...props} data-fluent="menu-item-indicator" />;
}

export type MenuItemIconProps = ComponentProps<typeof UiMenuItemIcon>;
export function MenuItemIcon(props: MenuItemIconProps) {
  return <UiMenuItemIcon {...props} data-fluent="menu-item-icon" />;
}

export type MenuArrowProps = ComponentProps<typeof UiMenuArrow>;
export function MenuArrow(props: MenuArrowProps) {
  return <UiMenuArrow {...props} data-fluent="menu-arrow" />;
}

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
  MenuCheckedChangeDetails,
  MenuCheckedChangeReason,
  MenuCheckboxItemState,
  MenuContentState,
  MenuContextTriggerProps,
  MenuContextTriggerState,
  MenuController,
  MenuData,
  MenuDataItem,
  MenuDismissReason,
  MenuFinalFocus,
  MenuItemIconState,
  MenuItemIndicatorState,
  MenuItemState,
  MenuOpenChangeReason,
  MenuOpenOptions,
  MenuOptions,
  MenuPayloadChangeReason,
  MenuPrimitive,
  MenuProps,
  MenuRadioGroupProps,
  MenuRadioGroupState,
  MenuRadioItemState,
  MenuSubProps,
  MenuTriggerProps,
  MenuTriggerState,
  MenuValueChangeDetails,
  MenuValueChangeReason,
} from "@ui-sdk/react/menu";
