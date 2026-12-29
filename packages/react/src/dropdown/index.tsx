"use client";

import * as React from "react";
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
} from "@ui-sdk/react/select";

export type DropdownAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DropdownSize = "small" | "medium" | "large";

export const Dropdown = UiSelect;
export { createSelectController as createDropdownController };

export function DropdownLabel(
  props: React.ComponentProps<typeof UiSelectLabel>,
): React.JSX.Element | null {
  return <UiSelectLabel {...props} data-fluent="dropdown-label" />;
}

export type DropdownTriggerProps = React.ComponentProps<typeof UiSelectTrigger> & {
  appearance?: DropdownAppearance;
  size?: DropdownSize;
};

export function DropdownTrigger({
  appearance = "outline",
  size = "medium",
  ...props
}: DropdownTriggerProps): React.JSX.Element {
  return (
    <UiSelectTrigger
      {...props}
      data-fluent="dropdown-trigger"
      data-appearance={appearance}
      data-size={size}
    />
  );
}

export function DropdownValue(
  props: React.ComponentProps<typeof UiSelectValue>,
): React.JSX.Element {
  return <UiSelectValue {...props} data-fluent="dropdown-value" />;
}

export function DropdownContent(
  props: React.ComponentProps<typeof UiSelectContent>,
): React.JSX.Element | null {
  return <UiSelectContent {...props} data-fluent="dropdown-content" />;
}

export function DropdownList(props: React.ComponentProps<typeof UiSelectList>): React.JSX.Element {
  return <UiSelectList {...props} data-fluent="dropdown-list" />;
}

export function DropdownOption(
  props: React.ComponentProps<typeof UiSelectItem>,
): React.JSX.Element {
  return <UiSelectItem {...props} data-fluent="dropdown-option" />;
}

export function DropdownOptionText(
  props: React.ComponentProps<typeof UiSelectItemText>,
): React.JSX.Element {
  return <UiSelectItemText {...props} data-fluent="dropdown-option-text" />;
}

export function DropdownOptionIndicator(
  props: React.ComponentProps<typeof UiSelectItemIndicator>,
): React.JSX.Element | null {
  return <UiSelectItemIndicator {...props} data-fluent="dropdown-option-indicator" />;
}

export function DropdownOptionGroup(
  props: React.ComponentProps<typeof UiSelectGroup>,
): React.JSX.Element {
  return <UiSelectGroup {...props} data-fluent="dropdown-option-group" />;
}

export function DropdownOptionGroupLabel(
  props: React.ComponentProps<typeof UiSelectGroupLabel>,
): React.JSX.Element {
  return <UiSelectGroupLabel {...props} data-fluent="dropdown-option-group-label" />;
}

export function DropdownSeparator(
  props: React.ComponentProps<typeof UiSelectSeparator>,
): React.JSX.Element {
  return <UiSelectSeparator {...props} data-fluent="dropdown-separator" />;
}

export function DropdownClear(
  props: React.ComponentProps<typeof UiSelectClear>,
): React.JSX.Element | null {
  return <UiSelectClear {...props} data-fluent="dropdown-clear" />;
}

export function DropdownEmpty(
  props: React.ComponentProps<typeof UiSelectEmpty>,
): React.JSX.Element | null {
  return <UiSelectEmpty {...props} data-fluent="dropdown-empty" />;
}
