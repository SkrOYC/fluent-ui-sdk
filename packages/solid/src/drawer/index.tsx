import {
  Drawer as UiDrawer,
  DrawerBackdrop as UiDrawerBackdrop,
  DrawerClose as UiDrawerClose,
  DrawerContent as UiDrawerContent,
  DrawerDescription as UiDrawerDescription,
  DrawerHandle as UiDrawerHandle,
  DrawerOutlet,
  DrawerShortcut,
  DrawerTitle as UiDrawerTitle,
  DrawerTrigger,
  createDrawerController,
  sheetPhysics,
  type DrawerProps as UiDrawerProps,
} from "@ui-sdk/solid/drawer";
import type { ComponentProps } from "solid-js";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom";
export type DrawerSize = "small" | "medium" | "large" | "full";

export type DrawerProps = UiDrawerProps & {
  type?: DrawerType;
  position?: DrawerPosition;
};

export function Drawer(props: DrawerProps) {
  return (
    <UiDrawer
      {...props}
      modal={props.modal ?? (props.type ?? "overlay") === "overlay"}
      side={props.side ?? props.position ?? "start"}
    />
  );
}

export type DrawerBackdropProps = ComponentProps<typeof UiDrawerBackdrop>;
export function DrawerBackdrop(props: DrawerBackdropProps) {
  return <UiDrawerBackdrop {...props} data-fluent="drawer-backdrop" />;
}

export type DrawerContentProps = ComponentProps<typeof UiDrawerContent> & {
  size?: DrawerSize;
  separator?: boolean;
};

export function DrawerContent(props: DrawerContentProps) {
  return (
    <UiDrawerContent
      {...props}
      data-fluent="drawer-content"
      data-size={props.size ?? "small"}
      data-separator={props.separator ? "true" : undefined}
    />
  );
}

export type DrawerHandleProps = ComponentProps<typeof UiDrawerHandle>;
export function DrawerHandle(props: DrawerHandleProps) {
  return <UiDrawerHandle {...props} data-fluent="drawer-handle" />;
}

export type DrawerTitleProps = ComponentProps<typeof UiDrawerTitle>;
export function DrawerTitle(props: DrawerTitleProps) {
  return <UiDrawerTitle {...props} data-fluent="drawer-title" />;
}

export type DrawerDescriptionProps = ComponentProps<typeof UiDrawerDescription>;
export function DrawerDescription(props: DrawerDescriptionProps) {
  return <UiDrawerDescription {...props} data-fluent="drawer-description" />;
}

export type DrawerCloseProps = ComponentProps<typeof UiDrawerClose>;
export function DrawerClose(props: DrawerCloseProps) {
  return <UiDrawerClose {...props} data-fluent="drawer-close" />;
}

export {
  DrawerOutlet,
  DrawerShortcut,
  DrawerTrigger,
  createDrawerController,
  sheetPhysics,
};
export type {
  DrawerApi,
  DrawerBackdropState,
  DrawerContentState,
  DrawerController,
  DrawerDismissAttemptDetails,
  DrawerDismissReason,
  DrawerDriver,
  DrawerHandleState,
  DrawerKeyframes,
  DrawerOpenChangeReason,
  DrawerOptions,
  DrawerOutletProps,
  DrawerOutletState,
  DrawerPayloadChangeReason,
  DrawerPrimitive,
  DrawerSide,
  DrawerSnapPointChangeReason,
  DrawerTriggerProps,
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/solid/drawer";
