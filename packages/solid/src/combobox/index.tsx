import { omit, type ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";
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
} from "@ui-sdk/solid/combobox";

export type ComboboxAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type ComboboxSize = "small" | "medium" | "large";

export const Combobox = UiCombobox;
export const ComboboxItems = UiComboboxItems;
export { createComboboxController };

export function ComboboxLabel(props: ComponentProps<typeof UiComboboxLabel>): JSX.Element {
  return <UiComboboxLabel {...props} data-fluent="combobox-label" />;
}

export type ComboboxInputProps = Omit<ComponentProps<typeof UiComboboxInput>, "size"> & {
  appearance?: ComboboxAppearance;
  size?: ComboboxSize;
};

export function ComboboxInput(props: ComboboxInputProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiComboboxInput
      {...rest}
      data-fluent="combobox-input"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export function ComboboxTrigger(props: ComponentProps<typeof UiComboboxTrigger>): JSX.Element {
  return <UiComboboxTrigger {...props} data-fluent="combobox-trigger" />;
}

export function ComboboxValue(props: ComponentProps<typeof UiComboboxValue>): JSX.Element {
  return <UiComboboxValue {...props} data-fluent="combobox-value" />;
}

export function ComboboxValueIcon(props: ComponentProps<typeof UiComboboxValueIcon>): JSX.Element {
  return <UiComboboxValueIcon {...props} data-fluent="combobox-value-icon" />;
}

export function ComboboxContent(props: ComponentProps<typeof UiComboboxContent>): JSX.Element {
  return <UiComboboxContent {...props} data-fluent="combobox-content" />;
}

export function ComboboxList(props: ComponentProps<typeof UiComboboxList>): JSX.Element {
  return <UiComboboxList {...props} data-fluent="combobox-list" />;
}

export function ComboboxItem(props: ComponentProps<typeof UiComboboxItem>): JSX.Element {
  return <UiComboboxItem {...props} data-fluent="combobox-item" />;
}

export function ComboboxItemText(props: ComponentProps<typeof UiComboboxItemText>): JSX.Element {
  return <UiComboboxItemText {...props} data-fluent="combobox-item-text" />;
}

export function ComboboxItemIndicator(
  props: ComponentProps<typeof UiComboboxItemIndicator>,
): JSX.Element {
  return <UiComboboxItemIndicator {...props} data-fluent="combobox-item-indicator" />;
}

export function ComboboxItemIcon(props: ComponentProps<typeof UiComboboxItemIcon>): JSX.Element {
  return <UiComboboxItemIcon {...props} data-fluent="combobox-item-icon" />;
}

export function ComboboxGroup(props: ComponentProps<typeof UiComboboxGroup>): JSX.Element {
  return <UiComboboxGroup {...props} data-fluent="combobox-group" />;
}

export function ComboboxGroupLabel(
  props: ComponentProps<typeof UiComboboxGroupLabel>,
): JSX.Element {
  return <UiComboboxGroupLabel {...props} data-fluent="combobox-group-label" />;
}

export function ComboboxSeparator(props: ComponentProps<typeof UiComboboxSeparator>): JSX.Element {
  return <UiComboboxSeparator {...props} data-fluent="combobox-separator" />;
}

export function ComboboxClear(props: ComponentProps<typeof UiComboboxClear>): JSX.Element {
  return <UiComboboxClear {...props} data-fluent="combobox-clear" />;
}

export function ComboboxEmpty(props: ComponentProps<typeof UiComboboxEmpty>): JSX.Element {
  return <UiComboboxEmpty {...props} data-fluent="combobox-empty" />;
}

export function ComboboxCreate(props: ComponentProps<typeof UiComboboxCreate>): JSX.Element {
  return <UiComboboxCreate {...props} data-fluent="combobox-create" />;
}

export function ComboboxStatus(props: ComponentProps<typeof UiComboboxStatus>): JSX.Element {
  return <UiComboboxStatus {...props} data-fluent="combobox-status" />;
}

export function ComboboxSelectAll(props: ComponentProps<typeof UiComboboxSelectAll>): JSX.Element {
  return <UiComboboxSelectAll {...props} data-fluent="combobox-select-all" />;
}

export function ComboboxArrow(props: ComponentProps<typeof UiComboboxArrow>): JSX.Element {
  return <UiComboboxArrow {...props} data-fluent="combobox-arrow" />;
}

export function ComboboxChips(props: ComponentProps<typeof UiComboboxChips>): JSX.Element {
  return <UiComboboxChips {...props} data-fluent="combobox-chips" />;
}

export function ComboboxChip(props: ComponentProps<typeof UiComboboxChip>): JSX.Element {
  return <UiComboboxChip {...props} data-fluent="combobox-chip" />;
}

export function ComboboxChipRemove(
  props: ComponentProps<typeof UiComboboxChipRemove>,
): JSX.Element {
  return <UiComboboxChipRemove {...props} data-fluent="combobox-chip-remove" />;
}

export function ComboboxChipsOverflow(
  props: ComponentProps<typeof UiComboboxChipsOverflow>,
): JSX.Element {
  return <UiComboboxChipsOverflow {...props} data-fluent="combobox-chips-overflow" />;
}
