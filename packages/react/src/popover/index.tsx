"use client";

import {
  Popover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverShortcut,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from "@ui-sdk/react/popover";
import type * as React from "react";

export type PopoverAppearance = "default" | "brand" | "inverted";
export type PopoverSize = "small" | "medium" | "large";

export type PopoverContentProps = React.ComponentProps<typeof UiPopoverContent> & {
  appearance?: PopoverAppearance;
  size?: PopoverSize;
};

export function PopoverContent({
  appearance = "default",
  size = "medium",
  ...props
}: PopoverContentProps) {
  return (
    <UiPopoverContent
      {...props}
      data-fluent="popover-content"
      data-appearance={appearance}
      data-size={size}
    />
  );
}

export type PopoverArrowProps = React.ComponentProps<typeof UiPopoverArrow>;
export function PopoverArrow(props: PopoverArrowProps) {
  return <UiPopoverArrow {...props} data-fluent="popover-arrow" />;
}

export type PopoverTitleProps = React.ComponentProps<typeof UiPopoverTitle>;
export function PopoverTitle(props: PopoverTitleProps) {
  return <UiPopoverTitle {...props} data-fluent="popover-title" />;
}

export type PopoverDescriptionProps = React.ComponentProps<typeof UiPopoverDescription>;
export function PopoverDescription(props: PopoverDescriptionProps) {
  return <UiPopoverDescription {...props} data-fluent="popover-description" />;
}

export type PopoverCloseProps = React.ComponentProps<typeof UiPopoverClose>;
export function PopoverClose(props: PopoverCloseProps) {
  return <UiPopoverClose {...props} data-fluent="popover-close" />;
}

export { Popover, PopoverShortcut, PopoverTrigger, createPopoverController };
export type {
  PopoverApi,
  PopoverArrowState,
  PopoverContentState,
  PopoverController,
  PopoverDismissReason,
  PopoverFinalFocus,
  PopoverInitialFocus,
  PopoverOpenChangeReason,
  PopoverOptions,
  PopoverPayloadChangeReason,
  PopoverPrimitive,
  PopoverProps,
  PopoverShortcutProps,
  PopoverShortcutState,
  PopoverTriggerProps,
  PopoverTriggerState,
} from "@ui-sdk/react/popover";
