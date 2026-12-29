export {
  Select as Dropdown,
  createSelectController as createDropdownController,
} from "@ui-sdk/svelte/select";
export { default as DropdownTrigger } from "./DropdownTrigger.svelte";
export { default as DropdownLabel } from "./DropdownLabel.svelte";
export { default as DropdownValue } from "./DropdownValue.svelte";
export { default as DropdownContent } from "./DropdownContent.svelte";
export { default as DropdownList } from "./DropdownList.svelte";
export { default as DropdownOption } from "./DropdownOption.svelte";
export { default as DropdownOptionText } from "./DropdownOptionText.svelte";
export { default as DropdownOptionIndicator } from "./DropdownOptionIndicator.svelte";
export { default as DropdownOptionGroup } from "./DropdownOptionGroup.svelte";
export { default as DropdownOptionGroupLabel } from "./DropdownOptionGroupLabel.svelte";
export { default as DropdownSeparator } from "./DropdownSeparator.svelte";
export { default as DropdownClear } from "./DropdownClear.svelte";
export { default as DropdownEmpty } from "./DropdownEmpty.svelte";

export type DropdownAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type DropdownSize = "small" | "medium" | "large";
