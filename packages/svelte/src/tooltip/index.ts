export { default as TooltipArrow } from "./TooltipArrow.svelte";
export { default as TooltipContent } from "./TooltipContent.svelte";
export { default as TooltipShortcut } from "./TooltipShortcut.svelte";
export {
  Tooltip,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/svelte/tooltip";

export type TooltipAppearance = "normal" | "inverted";

export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentProps,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipShortcutProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
} from "@ui-sdk/svelte/tooltip";
