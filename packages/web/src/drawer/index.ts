import "@ui-sdk/web/drawer";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom";
export type DrawerSize = "small" | "medium" | "large" | "full";

export function applyFluentDrawer(
  el: HTMLElement,
  options: { type?: DrawerType; position?: DrawerPosition } = {},
): void {
  const type = options.type ?? "overlay";
  const position = options.position ?? "start";
  el.setAttribute("data-fluent", "drawer");
  el.setAttribute("side", position);
  if (type === "inline") {
    el.setAttribute("modal", "false");
  }
}

export function applyFluentDrawerBackdrop(el: HTMLElement): void {
  el.setAttribute("data-fluent", "drawer-backdrop");
}

export function applyFluentDrawerContent(
  el: HTMLElement,
  options: { size?: DrawerSize; separator?: boolean } = {},
): void {
  el.setAttribute("data-fluent", "drawer-content");
  el.setAttribute("data-size", options.size ?? "small");
  if (options.separator) {
    el.setAttribute("data-separator", "true");
  } else {
    el.removeAttribute("data-separator");
  }
}

export function applyFluentDrawerHandle(el: HTMLElement): void {
  el.setAttribute("data-fluent", "drawer-handle");
}

export function applyFluentDrawerTitle(el: HTMLElement): void {
  el.setAttribute("data-fluent", "drawer-title");
}

export function applyFluentDrawerDescription(el: HTMLElement): void {
  el.setAttribute("data-fluent", "drawer-description");
}

export function applyFluentDrawerClose(el: HTMLElement): void {
  el.setAttribute("data-fluent", "drawer-close");
}

export { createDrawerController, sheetPhysics } from "@ui-sdk/web/drawer";
export type {
  DrawerApi,
  DrawerBackdropState,
  DrawerContentProps,
  DrawerContentState,
  DrawerController,
  DrawerDismissAttemptDetails,
  DrawerDismissReason,
  DrawerDriver,
  DrawerEvents,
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
  UiDrawerElement,
} from "@ui-sdk/web/drawer";
