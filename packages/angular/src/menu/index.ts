import { Directive } from "@angular/core";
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
  MenuSubTrigger as UiMenuSubTrigger,
  MenuTrigger,
  createMenuController,
} from "@ui-sdk/angular/menu";

@Directive({
  selector: "[fluentMenuContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "finalFocus",
        "keepMounted",
        "container",
        "uiMenuContent",
      ],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-content'",
  },
})
export class MenuContent {}

@Directive({
  selector: "[fluentMenuSubContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "finalFocus",
        "keepMounted",
        "container",
        "uiMenuSubContent",
      ],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-sub-content'",
  },
})
export class MenuSubContent {}

@Directive({
  selector: "[fluentMenuItem]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuItem,
      inputs: ["value", "label", "disabled", "destructive", "shortcut", "closeOnSelect"],
      outputs: ["select"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-item'",
  },
})
export class MenuItem {}

@Directive({
  selector: "[fluentMenuCheckboxItem]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuCheckboxItem,
      inputs: ["value", "label", "disabled", "checked", "defaultChecked", "closeOnSelect"],
      outputs: ["checkedChange", "beforeCheckedChange"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-checkbox-item'",
  },
})
export class MenuCheckboxItem {}

@Directive({
  selector: "[fluentMenuRadioItem]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuRadioItem,
      inputs: ["value", "label", "disabled", "closeOnSelect"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-radio-item'",
  },
})
export class MenuRadioItem {}

@Directive({
  selector: "[fluentMenuSubTrigger]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuSubTrigger,
      inputs: ["disabled"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-sub-trigger'",
  },
})
export class MenuSubTrigger {}

@Directive({
  selector: "[fluentMenuGroup]",
  standalone: true,
  hostDirectives: [{ directive: UiMenuGroup }],
  host: {
    "[attr.data-fluent]": "'menu-group'",
  },
})
export class MenuGroup {}

@Directive({
  selector: "[fluentMenuGroupLabel]",
  standalone: true,
  hostDirectives: [{ directive: UiMenuGroupLabel }],
  host: {
    "[attr.data-fluent]": "'menu-group-label'",
  },
})
export class MenuGroupLabel {}

@Directive({
  selector: "[fluentMenuSeparator]",
  standalone: true,
  hostDirectives: [{ directive: UiMenuSeparator }],
  host: {
    "[attr.data-fluent]": "'menu-separator'",
  },
})
export class MenuSeparator {}

@Directive({
  selector: "[fluentMenuShortcut]",
  standalone: true,
  hostDirectives: [{ directive: UiMenuShortcut }],
  host: {
    "[attr.data-fluent]": "'menu-shortcut'",
  },
})
export class MenuShortcut {}

@Directive({
  selector: "[fluentMenuItemIndicator]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuItemIndicator,
      inputs: ["keepMounted"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-item-indicator'",
  },
})
export class MenuItemIndicator {}

@Directive({
  selector: "[fluentMenuItemIcon]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiMenuItemIcon,
      inputs: ["mirror"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'menu-item-icon'",
  },
})
export class MenuItemIcon {}

@Directive({
  selector: "[fluentMenuArrow]",
  standalone: true,
  hostDirectives: [{ directive: UiMenuArrow }],
  host: {
    "[attr.data-fluent]": "'menu-arrow'",
  },
})
export class MenuArrow {}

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
  MenuAction,
  MenuActionDetails,
  MenuApi,
  MenuArrowState,
  MenuCheckboxItemCheckedChange,
  MenuCheckboxItemProps,
  MenuCheckboxItemState,
  MenuCheckedChange,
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
  MenuItemSelect,
  MenuItemState,
  MenuOpenChange,
  MenuOpenChangeReason,
  MenuOpenOptions,
  MenuOptions,
  MenuPayloadChange,
  MenuPayloadChangeReason,
  MenuPrimitive,
  MenuRadioGroupProps,
  MenuRadioGroupState,
  MenuRadioGroupValueChange,
  MenuRadioItemProps,
  MenuRadioItemState,
  MenuSubTriggerProps,
  MenuTriggerProps,
  MenuTriggerState,
  MenuValueChange,
  MenuValueChangeDetails,
  MenuValueChangeReason,
} from "@ui-sdk/angular/menu";
