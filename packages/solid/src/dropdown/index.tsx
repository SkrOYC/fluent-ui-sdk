import { omit, type ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";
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
} from "@ui-sdk/solid/select";

export type DropdownAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DropdownSize = "small" | "medium" | "large";

export const Dropdown = UiSelect;
export { createSelectController as createDropdownController };

export function DropdownLabel(props: ComponentProps<typeof UiSelectLabel>): JSX.Element {
  return <UiSelectLabel {...props} data-fluent="dropdown-label" />;
}

export type DropdownTriggerProps = ComponentProps<typeof UiSelectTrigger> & {
  appearance?: DropdownAppearance;
  size?: DropdownSize;
};

export function DropdownTrigger(props: DropdownTriggerProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiSelectTrigger
      {...rest}
      data-fluent="dropdown-trigger"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export function DropdownValue(props: ComponentProps<typeof UiSelectValue>): JSX.Element {
  return <UiSelectValue {...props} data-fluent="dropdown-value" />;
}

export function DropdownContent(props: ComponentProps<typeof UiSelectContent>): JSX.Element {
  return <UiSelectContent {...props} data-fluent="dropdown-content" />;
}

export function DropdownList(props: ComponentProps<typeof UiSelectList>): JSX.Element {
  return <UiSelectList {...props} data-fluent="dropdown-list" />;
}

export function DropdownOption(props: ComponentProps<typeof UiSelectItem>): JSX.Element {
  return <UiSelectItem {...props} data-fluent="dropdown-option" />;
}

export function DropdownOptionText(props: ComponentProps<typeof UiSelectItemText>): JSX.Element {
  return <UiSelectItemText {...props} data-fluent="dropdown-option-text" />;
}

export function DropdownOptionIndicator(
  props: ComponentProps<typeof UiSelectItemIndicator>,
): JSX.Element {
  return <UiSelectItemIndicator {...props} data-fluent="dropdown-option-indicator" />;
}

export function DropdownOptionGroup(props: ComponentProps<typeof UiSelectGroup>): JSX.Element {
  return <UiSelectGroup {...props} data-fluent="dropdown-option-group" />;
}

export function DropdownOptionGroupLabel(
  props: ComponentProps<typeof UiSelectGroupLabel>,
): JSX.Element {
  return <UiSelectGroupLabel {...props} data-fluent="dropdown-option-group-label" />;
}

export function DropdownSeparator(props: ComponentProps<typeof UiSelectSeparator>): JSX.Element {
  return <UiSelectSeparator {...props} data-fluent="dropdown-separator" />;
}

export function DropdownClear(props: ComponentProps<typeof UiSelectClear>): JSX.Element {
  return <UiSelectClear {...props} data-fluent="dropdown-clear" />;
}

export function DropdownEmpty(props: ComponentProps<typeof UiSelectEmpty>): JSX.Element {
  return <UiSelectEmpty {...props} data-fluent="dropdown-empty" />;
}
