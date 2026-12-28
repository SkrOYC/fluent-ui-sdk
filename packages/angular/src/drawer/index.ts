import { Directive, input } from "@angular/core";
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
} from "@ui-sdk/angular/drawer";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom";
export type DrawerSize = "small" | "medium" | "large" | "full";

@Directive({
  selector: "[fluentDrawer]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDrawer,
      inputs: [
        "open",
        "defaultOpen",
        "modal",
        "closeOnOutsidePress",
        "dismissible",
        "persistentElements",
        "pendingAnnouncement",
        "controller",
        "snapPoints",
        "snapPoint",
        "defaultSnapPoint",
        "side",
        "modalAbove",
        "driver",
        "expandOnScroll",
        "physics",
        "themeColor",
        "preventEdgeSwipe",
        "container",
        "debug",
      ],
      outputs: [
        "openChange",
        "beforeOpenChange",
        "openChangeComplete",
        "payloadChange",
        "beforePayloadChange",
        "snapPointChange",
        "beforeSnapPointChange",
        "dismissAttempt",
      ],
    },
  ],
})
export class Drawer {}

@Directive({
  selector: "[fluentDrawerBackdrop]",
  standalone: true,
  hostDirectives: [{ directive: UiDrawerBackdrop }],
  host: {
    "[attr.data-fluent]": "'drawer-backdrop'",
  },
})
export class DrawerBackdrop {}

@Directive({
  selector: "[fluentDrawerContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDrawerContent,
      inputs: [
        "initialFocus",
        "finalFocus",
        "keepMounted",
        "container",
        "uiDrawerContent",
      ],
    },
  ],
  host: {
    "[attr.data-fluent]": "'drawer-content'",
    "[attr.data-size]": "size()",
    "[attr.data-separator]": "separator() ? 'true' : null",
  },
})
export class DrawerContent {
  readonly size = input<DrawerSize>("small");
  readonly separator = input<boolean>(false);
}

@Directive({
  selector: "[fluentDrawerHandle]",
  standalone: true,
  hostDirectives: [{ directive: UiDrawerHandle }],
  host: {
    "[attr.data-fluent]": "'drawer-handle'",
  },
})
export class DrawerHandle {}

@Directive({
  selector: "[fluentDrawerTitle]",
  standalone: true,
  hostDirectives: [{ directive: UiDrawerTitle }],
  host: {
    "[attr.data-fluent]": "'drawer-title'",
  },
})
export class DrawerTitle {}

@Directive({
  selector: "[fluentDrawerDescription]",
  standalone: true,
  hostDirectives: [{ directive: UiDrawerDescription }],
  host: {
    "[attr.data-fluent]": "'drawer-description'",
  },
})
export class DrawerDescription {}

@Directive({
  selector: "[fluentDrawerClose]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDrawerClose,
      inputs: ["value"],
      outputs: ["action"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'drawer-close'",
  },
})
export class DrawerClose {}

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
  DrawerCloseAction,
  DrawerContentProps,
  DrawerContentState,
  DrawerController,
  DrawerDismissAttemptDetails,
  DrawerDismissReason,
  DrawerDriver,
  DrawerHandleState,
  DrawerKeyframes,
  DrawerOpenChange,
  DrawerOpenChangeReason,
  DrawerOptions,
  DrawerOutletProps,
  DrawerOutletState,
  DrawerPayloadChange,
  DrawerPayloadChangeReason,
  DrawerPrimitive,
  DrawerSide,
  DrawerSnapPointChange,
  DrawerSnapPointChangeReason,
  DrawerTriggerProps,
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/angular/drawer";
