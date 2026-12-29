"use client";

import * as React from "react";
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
  SelectItems as UiSelectItems,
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
} from "@ui-sdk/react/select";

export type SelectAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SelectSize = "small" | "medium" | "large";

export const Select = UiSelect;
export const SelectItems = UiSelectItems;
export { createSelectController };

export function SelectLabel(
  props: React.ComponentProps<typeof UiSelectLabel>,
): React.JSX.Element | null {
  return <UiSelectLabel {...props} data-fluent="select-label" />;
}

export type SelectTriggerProps = React.ComponentProps<typeof UiSelectTrigger> & {
  appearance?: SelectAppearance;
  size?: SelectSize;
};

export function SelectTrigger({
  appearance = "outline",
  size = "medium",
  ...props
}: SelectTriggerProps): React.JSX.Element {
  return (
    <UiSelectTrigger
      {...props}
      data-fluent="select-trigger"
      data-appearance={appearance}
      data-size={size}
    />
  );
}

export function SelectValue(props: React.ComponentProps<typeof UiSelectValue>): React.JSX.Element {
  return <UiSelectValue {...props} data-fluent="select-value" />;
}

export function SelectValueIcon(
  props: React.ComponentProps<typeof UiSelectValueIcon>,
): React.JSX.Element | null {
  return <UiSelectValueIcon {...props} data-fluent="select-value-icon" />;
}

export function SelectContent(
  props: React.ComponentProps<typeof UiSelectContent>,
): React.JSX.Element | null {
  return <UiSelectContent {...props} data-fluent="select-content" />;
}

export function SelectList(props: React.ComponentProps<typeof UiSelectList>): React.JSX.Element {
  return <UiSelectList {...props} data-fluent="select-list" />;
}

export function SelectItem(props: React.ComponentProps<typeof UiSelectItem>): React.JSX.Element {
  return <UiSelectItem {...props} data-fluent="select-item" />;
}

export function SelectItemText(
  props: React.ComponentProps<typeof UiSelectItemText>,
): React.JSX.Element {
  return <UiSelectItemText {...props} data-fluent="select-item-text" />;
}

export function SelectItemIndicator(
  props: React.ComponentProps<typeof UiSelectItemIndicator>,
): React.JSX.Element | null {
  return <UiSelectItemIndicator {...props} data-fluent="select-item-indicator" />;
}

export function SelectItemIcon(
  props: React.ComponentProps<typeof UiSelectItemIcon>,
): React.JSX.Element | null {
  return <UiSelectItemIcon {...props} data-fluent="select-item-icon" />;
}

export function SelectGroup(props: React.ComponentProps<typeof UiSelectGroup>): React.JSX.Element {
  return <UiSelectGroup {...props} data-fluent="select-group" />;
}

export function SelectGroupLabel(
  props: React.ComponentProps<typeof UiSelectGroupLabel>,
): React.JSX.Element {
  return <UiSelectGroupLabel {...props} data-fluent="select-group-label" />;
}

export function SelectSeparator(
  props: React.ComponentProps<typeof UiSelectSeparator>,
): React.JSX.Element {
  return <UiSelectSeparator {...props} data-fluent="select-separator" />;
}

export function SelectClear(
  props: React.ComponentProps<typeof UiSelectClear>,
): React.JSX.Element | null {
  return <UiSelectClear {...props} data-fluent="select-clear" />;
}

export function SelectEmpty(
  props: React.ComponentProps<typeof UiSelectEmpty>,
): React.JSX.Element | null {
  return <UiSelectEmpty {...props} data-fluent="select-empty" />;
}

export function SelectInput(props: React.ComponentProps<typeof UiSelectInput>): React.JSX.Element {
  return <UiSelectInput {...props} data-fluent="select-input" />;
}

export function SelectStatus(
  props: React.ComponentProps<typeof UiSelectStatus>,
): React.JSX.Element | null {
  return <UiSelectStatus {...props} data-fluent="select-status" />;
}

export function SelectSelectAll(
  props: React.ComponentProps<typeof UiSelectSelectAll>,
): React.JSX.Element | null {
  return <UiSelectSelectAll {...props} data-fluent="select-select-all" />;
}

export function SelectArrow(
  props: React.ComponentProps<typeof UiSelectArrow>,
): React.JSX.Element | null {
  return <UiSelectArrow {...props} data-fluent="select-arrow" />;
}

export function SelectScrollUpArrow(
  props: React.ComponentProps<typeof UiSelectScrollUpArrow>,
): React.JSX.Element | null {
  return <UiSelectScrollUpArrow {...props} data-fluent="select-scroll-up-arrow" />;
}

export function SelectScrollDownArrow(
  props: React.ComponentProps<typeof UiSelectScrollDownArrow>,
): React.JSX.Element | null {
  return <UiSelectScrollDownArrow {...props} data-fluent="select-scroll-down-arrow" />;
}
