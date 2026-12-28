export { default as TeachingPopoverArrow } from "./TeachingPopoverArrow.svelte";
export { default as TeachingPopoverBody } from "./TeachingPopoverBody.svelte";
export { default as TeachingPopoverClose } from "./TeachingPopoverClose.svelte";
export { default as TeachingPopoverFooter } from "./TeachingPopoverFooter.svelte";
export { default as TeachingPopoverHeader } from "./TeachingPopoverHeader.svelte";
export { default as TeachingPopoverSurface } from "./TeachingPopoverSurface.svelte";
export { default as TeachingPopoverTitle } from "./TeachingPopoverTitle.svelte";
export {
  Popover as TeachingPopover,
  PopoverShortcut as TeachingPopoverShortcut,
  PopoverTrigger as TeachingPopoverTrigger,
  createPopoverController as createTeachingPopoverController,
} from "@ui-sdk/svelte/popover";

export type TeachingPopoverAppearance = "default" | "brand";
export type TeachingPopoverSize = "small" | "medium" | "large";
export type TeachingPopoverFooterLayout = "horizontal" | "vertical";

export type {
  PopoverApi as TeachingPopoverApi,
  PopoverArrowState as TeachingPopoverArrowState,
  PopoverContentProps as TeachingPopoverSurfaceProps,
  PopoverContentState as TeachingPopoverSurfaceState,
  PopoverController as TeachingPopoverController,
  PopoverDismissReason as TeachingPopoverDismissReason,
  PopoverFinalFocus as TeachingPopoverFinalFocus,
  PopoverInitialFocus as TeachingPopoverInitialFocus,
  PopoverOpenChangeReason as TeachingPopoverOpenChangeReason,
  PopoverOptions as TeachingPopoverOptions,
  PopoverPayloadChangeReason as TeachingPopoverPayloadChangeReason,
  PopoverPrimitive as TeachingPopoverPrimitive,
  PopoverShortcutProps as TeachingPopoverShortcutProps,
  PopoverShortcutState as TeachingPopoverShortcutState,
  PopoverTriggerProps as TeachingPopoverTriggerProps,
  PopoverTriggerState as TeachingPopoverTriggerState,
} from "@ui-sdk/svelte/popover";
