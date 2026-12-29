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
} from "@ui-sdk/solid/popover";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type TeachingPopoverAppearance = "default" | "brand";
export type TeachingPopoverSize = "small" | "medium" | "large";
export type TeachingPopoverFooterLayout = "horizontal" | "vertical";

export type TeachingPopoverSurfaceProps = ComponentProps<typeof UiPopoverContent> & {
  appearance?: TeachingPopoverAppearance;
  size?: TeachingPopoverSize;
};

export function TeachingPopoverSurface(props: TeachingPopoverSurfaceProps) {
  const rest = omit(props, "appearance", "size");
  return (
    <UiPopoverContent
      {...rest}
      data-fluent="teaching-popover-surface"
      data-appearance={props.appearance ?? "default"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type TeachingPopoverHeaderProps = JSX.HTMLAttributes<HTMLDivElement>;
export function TeachingPopoverHeader(props: TeachingPopoverHeaderProps) {
  return <div {...props} data-fluent="teaching-popover-header" />;
}

export type TeachingPopoverTitleProps = ComponentProps<typeof UiPopoverTitle>;
export function TeachingPopoverTitle(props: TeachingPopoverTitleProps) {
  return <UiPopoverTitle {...props} data-fluent="teaching-popover-title" />;
}

export type TeachingPopoverBodyProps = ComponentProps<typeof UiPopoverDescription>;
export function TeachingPopoverBody(props: TeachingPopoverBodyProps) {
  return <UiPopoverDescription {...props} data-fluent="teaching-popover-body" />;
}

export type TeachingPopoverFooterProps = JSX.HTMLAttributes<HTMLDivElement> & {
  layout?: TeachingPopoverFooterLayout;
};
export function TeachingPopoverFooter(props: TeachingPopoverFooterProps) {
  const rest = omit(props, "layout");
  return (
    <div
      {...rest}
      data-fluent="teaching-popover-footer"
      data-layout={props.layout ?? "horizontal"}
    />
  );
}

export type TeachingPopoverCloseProps = ComponentProps<typeof UiPopoverClose>;
export function TeachingPopoverClose(props: TeachingPopoverCloseProps) {
  return <UiPopoverClose {...props} data-fluent="teaching-popover-close" />;
}

export type TeachingPopoverArrowProps = ComponentProps<typeof UiPopoverArrow>;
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
} from "@ui-sdk/solid/popover";
