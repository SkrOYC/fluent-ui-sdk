import {
  Popover as TeachingPopover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverShortcut as TeachingPopoverShortcut,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger as TeachingPopoverTrigger,
  createPopoverController as createTeachingPopoverController,
} from "@ui-sdk/react/popover";
import type * as React from "react";

export type TeachingPopoverAppearance = "default" | "brand";
export type TeachingPopoverSize = "small" | "medium" | "large";
export type TeachingPopoverFooterLayout = "horizontal" | "vertical";

export type TeachingPopoverSurfaceProps = React.ComponentProps<
  typeof UiPopoverContent
> & {
  appearance?: TeachingPopoverAppearance;
  size?: TeachingPopoverSize;
};

export function TeachingPopoverSurface({
  appearance = "default",
  size = "medium",
  ...props
}: TeachingPopoverSurfaceProps) {
  return (
    <UiPopoverContent
      {...props}
      data-fluent="teaching-popover-surface"
      data-appearance={appearance}
      data-size={size}
    />
  );
}

export type TeachingPopoverHeaderProps = React.ComponentProps<"div">;
export function TeachingPopoverHeader(props: TeachingPopoverHeaderProps) {
  return <div {...props} data-fluent="teaching-popover-header" />;
}

export type TeachingPopoverTitleProps = React.ComponentProps<
  typeof UiPopoverTitle
>;
export function TeachingPopoverTitle(props: TeachingPopoverTitleProps) {
  return <UiPopoverTitle {...props} data-fluent="teaching-popover-title" />;
}

export type TeachingPopoverBodyProps = React.ComponentProps<
  typeof UiPopoverDescription
>;
export function TeachingPopoverBody(props: TeachingPopoverBodyProps) {
  return (
    <UiPopoverDescription {...props} data-fluent="teaching-popover-body" />
  );
}

export type TeachingPopoverFooterProps = React.ComponentProps<"div"> & {
  layout?: TeachingPopoverFooterLayout;
};
export function TeachingPopoverFooter({
  layout = "horizontal",
  ...props
}: TeachingPopoverFooterProps) {
  return (
    <div
      {...props}
      data-fluent="teaching-popover-footer"
      data-layout={layout}
    />
  );
}

export type TeachingPopoverCloseProps = React.ComponentProps<
  typeof UiPopoverClose
>;
export function TeachingPopoverClose(props: TeachingPopoverCloseProps) {
  return <UiPopoverClose {...props} data-fluent="teaching-popover-close" />;
}

export type TeachingPopoverArrowProps = React.ComponentProps<
  typeof UiPopoverArrow
>;
export function TeachingPopoverArrow(props: TeachingPopoverArrowProps) {
  return <UiPopoverArrow {...props} data-fluent="teaching-popover-arrow" />;
}

export {
  TeachingPopover,
  TeachingPopoverShortcut,
  TeachingPopoverTrigger,
  createTeachingPopoverController,
};
export type {
  PopoverApi as TeachingPopoverApi,
  PopoverArrowState as TeachingPopoverArrowState,
  PopoverContentState as TeachingPopoverSurfaceState,
  PopoverController as TeachingPopoverController,
  PopoverDismissReason as TeachingPopoverDismissReason,
  PopoverFinalFocus as TeachingPopoverFinalFocus,
  PopoverInitialFocus as TeachingPopoverInitialFocus,
  PopoverOpenChangeReason as TeachingPopoverOpenChangeReason,
  PopoverOptions as TeachingPopoverOptions,
  PopoverPayloadChangeReason as TeachingPopoverPayloadChangeReason,
  PopoverPrimitive as TeachingPopoverPrimitive,
  PopoverProps as TeachingPopoverProps,
  PopoverShortcutProps as TeachingPopoverShortcutProps,
  PopoverShortcutState as TeachingPopoverShortcutState,
  PopoverTriggerProps as TeachingPopoverTriggerProps,
  PopoverTriggerState as TeachingPopoverTriggerState,
} from "@ui-sdk/react/popover";
