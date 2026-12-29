import { omit, type ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";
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
} from "@ui-sdk/solid/select";

export type SelectAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type SelectSize = "small" | "medium" | "large";

export const Select = UiSelect;
export const SelectItems = UiSelectItems;
export { createSelectController };

export function SelectLabel(props: ComponentProps<typeof UiSelectLabel>): JSX.Element {
  return <UiSelectLabel {...props} data-fluent="select-label" />;
}

export type SelectTriggerProps = ComponentProps<typeof UiSelectTrigger> & {
  appearance?: SelectAppearance;
  size?: SelectSize;
};

export function SelectTrigger(props: SelectTriggerProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiSelectTrigger
      {...rest}
      data-fluent="select-trigger"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export function SelectValue(props: ComponentProps<typeof UiSelectValue>): JSX.Element {
  return <UiSelectValue {...props} data-fluent="select-value" />;
}

export function SelectValueIcon(props: ComponentProps<typeof UiSelectValueIcon>): JSX.Element {
  return <UiSelectValueIcon {...props} data-fluent="select-value-icon" />;
}

export function SelectContent(props: ComponentProps<typeof UiSelectContent>): JSX.Element {
  return <UiSelectContent {...props} data-fluent="select-content" />;
}

export function SelectList(props: ComponentProps<typeof UiSelectList>): JSX.Element {
  return <UiSelectList {...props} data-fluent="select-list" />;
}

export function SelectItem(props: ComponentProps<typeof UiSelectItem>): JSX.Element {
  return <UiSelectItem {...props} data-fluent="select-item" />;
}

export function SelectItemText(props: ComponentProps<typeof UiSelectItemText>): JSX.Element {
  return <UiSelectItemText {...props} data-fluent="select-item-text" />;
}

export function SelectItemIndicator(
  props: ComponentProps<typeof UiSelectItemIndicator>,
): JSX.Element {
  return <UiSelectItemIndicator {...props} data-fluent="select-item-indicator" />;
}

export function SelectItemIcon(props: ComponentProps<typeof UiSelectItemIcon>): JSX.Element {
  return <UiSelectItemIcon {...props} data-fluent="select-item-icon" />;
}

export function SelectGroup(props: ComponentProps<typeof UiSelectGroup>): JSX.Element {
  return <UiSelectGroup {...props} data-fluent="select-group" />;
}

export function SelectGroupLabel(props: ComponentProps<typeof UiSelectGroupLabel>): JSX.Element {
  return <UiSelectGroupLabel {...props} data-fluent="select-group-label" />;
}

export function SelectSeparator(props: ComponentProps<typeof UiSelectSeparator>): JSX.Element {
  return <UiSelectSeparator {...props} data-fluent="select-separator" />;
}

export function SelectClear(props: ComponentProps<typeof UiSelectClear>): JSX.Element {
  return <UiSelectClear {...props} data-fluent="select-clear" />;
}

export function SelectEmpty(props: ComponentProps<typeof UiSelectEmpty>): JSX.Element {
  return <UiSelectEmpty {...props} data-fluent="select-empty" />;
}

export function SelectInput(props: ComponentProps<typeof UiSelectInput>): JSX.Element {
  return <UiSelectInput {...props} data-fluent="select-input" />;
}

export function SelectStatus(props: ComponentProps<typeof UiSelectStatus>): JSX.Element {
  return <UiSelectStatus {...props} data-fluent="select-status" />;
}

export function SelectSelectAll(props: ComponentProps<typeof UiSelectSelectAll>): JSX.Element {
  return <UiSelectSelectAll {...props} data-fluent="select-select-all" />;
}

export function SelectArrow(props: ComponentProps<typeof UiSelectArrow>): JSX.Element {
  return <UiSelectArrow {...props} data-fluent="select-arrow" />;
}

export function SelectScrollUpArrow(
  props: ComponentProps<typeof UiSelectScrollUpArrow>,
): JSX.Element {
  return <UiSelectScrollUpArrow {...props} data-fluent="select-scroll-up-arrow" />;
}

export function SelectScrollDownArrow(
  props: ComponentProps<typeof UiSelectScrollDownArrow>,
): JSX.Element {
  return <UiSelectScrollDownArrow {...props} data-fluent="select-scroll-down-arrow" />;
}
