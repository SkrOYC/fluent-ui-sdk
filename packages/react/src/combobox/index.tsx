"use client";

import * as React from "react";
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
  ComboboxItems as UiComboboxItems,
  ComboboxLabel as UiComboboxLabel,
  ComboboxList as UiComboboxList,
  ComboboxSelectAll as UiComboboxSelectAll,
  ComboboxSeparator as UiComboboxSeparator,
  ComboboxStatus as UiComboboxStatus,
  ComboboxTrigger as UiComboboxTrigger,
  ComboboxValue as UiComboboxValue,
  ComboboxValueIcon as UiComboboxValueIcon,
  createComboboxController,
} from "@ui-sdk/react/combobox";

export type ComboboxAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type ComboboxSize = "small" | "medium" | "large";

export const Combobox = UiCombobox;
export const ComboboxItems = UiComboboxItems;
export { createComboboxController };

export function ComboboxLabel(
  props: React.ComponentProps<typeof UiComboboxLabel>,
): React.JSX.Element | null {
  return <UiComboboxLabel {...props} data-fluent="combobox-label" />;
}

export type ComboboxInputProps = Omit<React.ComponentProps<typeof UiComboboxInput>, "size"> & {
  appearance?: ComboboxAppearance;
  size?: ComboboxSize;
};

export function ComboboxInput({
  appearance = "outline",
  size = "medium",
  ...props
}: ComboboxInputProps): React.JSX.Element {
  return (
    <UiComboboxInput
      {...props}
      data-fluent="combobox-input"
      data-appearance={appearance}
      data-size={size}
    />
  );
}

export function ComboboxTrigger(
  props: React.ComponentProps<typeof UiComboboxTrigger>,
): React.JSX.Element {
  return <UiComboboxTrigger {...props} data-fluent="combobox-trigger" />;
}

export function ComboboxValue(
  props: React.ComponentProps<typeof UiComboboxValue>,
): React.JSX.Element {
  return <UiComboboxValue {...props} data-fluent="combobox-value" />;
}

export function ComboboxValueIcon(
  props: React.ComponentProps<typeof UiComboboxValueIcon>,
): React.JSX.Element | null {
  return <UiComboboxValueIcon {...props} data-fluent="combobox-value-icon" />;
}

export function ComboboxContent(
  props: React.ComponentProps<typeof UiComboboxContent>,
): React.JSX.Element | null {
  return <UiComboboxContent {...props} data-fluent="combobox-content" />;
}

export function ComboboxList(
  props: React.ComponentProps<typeof UiComboboxList>,
): React.JSX.Element {
  return <UiComboboxList {...props} data-fluent="combobox-list" />;
}

export function ComboboxItem(
  props: React.ComponentProps<typeof UiComboboxItem>,
): React.JSX.Element {
  return <UiComboboxItem {...props} data-fluent="combobox-item" />;
}

export function ComboboxItemText(
  props: React.ComponentProps<typeof UiComboboxItemText>,
): React.JSX.Element {
  return <UiComboboxItemText {...props} data-fluent="combobox-item-text" />;
}

export function ComboboxItemIndicator(
  props: React.ComponentProps<typeof UiComboboxItemIndicator>,
): React.JSX.Element | null {
  return <UiComboboxItemIndicator {...props} data-fluent="combobox-item-indicator" />;
}

export function ComboboxItemIcon(
  props: React.ComponentProps<typeof UiComboboxItemIcon>,
): React.JSX.Element | null {
  return <UiComboboxItemIcon {...props} data-fluent="combobox-item-icon" />;
}

export function ComboboxGroup(
  props: React.ComponentProps<typeof UiComboboxGroup>,
): React.JSX.Element {
  return <UiComboboxGroup {...props} data-fluent="combobox-group" />;
}

export function ComboboxGroupLabel(
  props: React.ComponentProps<typeof UiComboboxGroupLabel>,
): React.JSX.Element {
  return <UiComboboxGroupLabel {...props} data-fluent="combobox-group-label" />;
}

export function ComboboxSeparator(
  props: React.ComponentProps<typeof UiComboboxSeparator>,
): React.JSX.Element {
  return <UiComboboxSeparator {...props} data-fluent="combobox-separator" />;
}

export function ComboboxClear(
  props: React.ComponentProps<typeof UiComboboxClear>,
): React.JSX.Element | null {
  return <UiComboboxClear {...props} data-fluent="combobox-clear" />;
}

export function ComboboxEmpty(
  props: React.ComponentProps<typeof UiComboboxEmpty>,
): React.JSX.Element | null {
  return <UiComboboxEmpty {...props} data-fluent="combobox-empty" />;
}

export function ComboboxCreate(
  props: React.ComponentProps<typeof UiComboboxCreate>,
): React.JSX.Element | null {
  return <UiComboboxCreate {...props} data-fluent="combobox-create" />;
}

export function ComboboxStatus(
  props: React.ComponentProps<typeof UiComboboxStatus>,
): React.JSX.Element | null {
  return <UiComboboxStatus {...props} data-fluent="combobox-status" />;
}

export function ComboboxSelectAll(
  props: React.ComponentProps<typeof UiComboboxSelectAll>,
): React.JSX.Element | null {
  return <UiComboboxSelectAll {...props} data-fluent="combobox-select-all" />;
}

export function ComboboxArrow(
  props: React.ComponentProps<typeof UiComboboxArrow>,
): React.JSX.Element | null {
  return <UiComboboxArrow {...props} data-fluent="combobox-arrow" />;
}

export function ComboboxChips(
  props: React.ComponentProps<typeof UiComboboxChips>,
): React.JSX.Element {
  return <UiComboboxChips {...props} data-fluent="combobox-chips" />;
}

export function ComboboxChip(
  props: React.ComponentProps<typeof UiComboboxChip>,
): React.JSX.Element {
  return <UiComboboxChip {...props} data-fluent="combobox-chip" />;
}

export function ComboboxChipRemove(
  props: React.ComponentProps<typeof UiComboboxChipRemove>,
): React.JSX.Element {
  return <UiComboboxChipRemove {...props} data-fluent="combobox-chip-remove" />;
}

export function ComboboxChipsOverflow(
  props: React.ComponentProps<typeof UiComboboxChipsOverflow>,
): React.JSX.Element | null {
  return <UiComboboxChipsOverflow {...props} data-fluent="combobox-chips-overflow" />;
}
