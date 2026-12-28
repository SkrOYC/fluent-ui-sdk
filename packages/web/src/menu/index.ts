import "@ui-sdk/web/menu";

export function applyFluentMenuContent(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-content");
}

export function applyFluentMenuSubContent(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-sub-content");
}

export function applyFluentMenuItem(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-item");
}

export function applyFluentMenuCheckboxItem(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-checkbox-item");
}

export function applyFluentMenuRadioItem(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-radio-item");
}

export function applyFluentMenuSubTrigger(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-sub-trigger");
}

export function applyFluentMenuGroup(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-group");
}

export function applyFluentMenuGroupLabel(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-group-label");
}

export function applyFluentMenuSeparator(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-separator");
}

export function applyFluentMenuShortcut(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-shortcut");
}

export function applyFluentMenuItemIndicator(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-item-indicator");
}

export function applyFluentMenuItemIcon(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-item-icon");
}

export function applyFluentMenuArrow(el: HTMLElement): void {
  el.setAttribute("data-fluent", "menu-arrow");
}

export { createMenuController } from "@ui-sdk/web/menu";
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
  MenuEvents,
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
  UiMenuElement,
  UiMenuSubElement,
} from "@ui-sdk/web/menu";
