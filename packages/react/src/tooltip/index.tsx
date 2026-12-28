import {
  Tooltip,
  TooltipArrow as UiTooltipArrow,
  TooltipContent as UiTooltipContent,
  TooltipShortcut as UiTooltipShortcut,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/react/tooltip";
import type * as React from "react";

export type TooltipAppearance = "normal" | "inverted";

export type TooltipContentProps = React.ComponentProps<
  typeof UiTooltipContent
> & {
  appearance?: TooltipAppearance;
};

export function TooltipContent({
  appearance = "normal",
  ...props
}: TooltipContentProps) {
  return (
    <UiTooltipContent
      {...props}
      data-fluent="tooltip-content"
      data-appearance={appearance}
    />
  );
}

export type TooltipArrowProps = React.ComponentProps<typeof UiTooltipArrow>;
export function TooltipArrow(props: TooltipArrowProps) {
  return <UiTooltipArrow {...props} data-fluent="tooltip-arrow" />;
}

export type TooltipShortcutProps = React.ComponentProps<
  typeof UiTooltipShortcut
>;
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
} from "@ui-sdk/react/tooltip";
