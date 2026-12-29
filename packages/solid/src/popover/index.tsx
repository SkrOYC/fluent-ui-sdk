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
} from "@ui-sdk/solid/popover";
import { omit, type ComponentProps } from "solid-js";

export type PopoverAppearance = "default" | "brand" | "inverted";
export type PopoverSize = "small" | "medium" | "large";

export type PopoverContentProps = ComponentProps<typeof UiPopoverContent> & {
  appearance?: PopoverAppearance;
  size?: PopoverSize;
};

export function PopoverContent(props: PopoverContentProps) {
  const rest = omit(props, "appearance", "size");
  return (
    <UiPopoverContent
      {...rest}
      data-fluent="popover-content"
      data-appearance={props.appearance ?? "default"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type PopoverArrowProps = ComponentProps<typeof UiPopoverArrow>;
export function PopoverArrow(props: PopoverArrowProps) {
  return <UiPopoverArrow {...props} data-fluent="popover-arrow" />;
}

export type PopoverTitleProps = ComponentProps<typeof UiPopoverTitle>;
export function PopoverTitle(props: PopoverTitleProps) {
  return <UiPopoverTitle {...props} data-fluent="popover-title" />;
}

export type PopoverDescriptionProps = ComponentProps<typeof UiPopoverDescription>;
export function PopoverDescription(props: PopoverDescriptionProps) {
  return <UiPopoverDescription {...props} data-fluent="popover-description" />;
}

export type PopoverCloseProps = ComponentProps<typeof UiPopoverClose>;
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
} from "@ui-sdk/solid/popover";
