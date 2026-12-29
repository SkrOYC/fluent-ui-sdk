import {
  Tooltip,
  TooltipArrow as UiTooltipArrow,
  TooltipContent as UiTooltipContent,
  TooltipShortcut as UiTooltipShortcut,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/solid/tooltip";
import { omit, type ComponentProps } from "solid-js";

export type TooltipAppearance = "normal" | "inverted";

export type TooltipContentProps = ComponentProps<typeof UiTooltipContent> & {
  appearance?: TooltipAppearance;
};

export function TooltipContent(props: TooltipContentProps) {
  const rest = omit(props, "appearance");
  return (
    <UiTooltipContent
      {...rest}
      data-fluent="tooltip-content"
      data-appearance={props.appearance ?? "normal"}
    />
  );
}

export type TooltipArrowProps = ComponentProps<typeof UiTooltipArrow>;
export function TooltipArrow(props: TooltipArrowProps) {
  return <UiTooltipArrow {...props} data-fluent="tooltip-arrow" />;
}

export type TooltipShortcutProps = ComponentProps<typeof UiTooltipShortcut>;
export function TooltipShortcut(props: TooltipShortcutProps) {
  return <UiTooltipShortcut {...props} data-fluent="tooltip-shortcut" />;
}

export { Tooltip, TooltipTrigger, createTooltipController };
export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
} from "@ui-sdk/solid/tooltip";
