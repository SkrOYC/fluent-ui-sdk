import { Directive, effect, inject, input } from "@angular/core";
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
        "side: position",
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
export class Drawer {
  readonly type = input<DrawerType | undefined>(undefined);
  private readonly uiDrawer = inject(UiDrawer, { self: true });

  constructor() {
    effect(() => {
      const drawerType = this.type();
      if (drawerType === undefined) {
        return;
      }

      const resolvedModal =
        this.uiDrawer.modal() ?? drawerType === "overlay";
      const resolvedSide = this.uiDrawer.side();

      this.uiDrawer.handle.instance.setOptions({
        id: "",
        open: this.uiDrawer.open(),
        defaultOpen: this.uiDrawer.defaultOpen(),
        modal: resolvedModal,
        closeOnOutsidePress: this.uiDrawer.closeOnOutsidePress(),
        dismissible: this.uiDrawer.dismissible(),
        persistentElements: this.uiDrawer.persistentElements(),
        pendingAnnouncement: this.uiDrawer.pendingAnnouncement(),
        controller: this.uiDrawer.controller(),
        snapPoints: this.uiDrawer.snapPoints(),
        snapPoint: this.uiDrawer.snapPoint(),
        defaultSnapPoint: this.uiDrawer.defaultSnapPoint(),
        side: resolvedSide,
        modalAbove: this.uiDrawer.modalAbove(),
        driver: this.uiDrawer.driver(),
        expandOnScroll: this.uiDrawer.expandOnScroll(),
        physics: this.uiDrawer.physics(),
        themeColor: this.uiDrawer.themeColor(),
        preventEdgeSwipe: this.uiDrawer.preventEdgeSwipe(),
        debug: this.uiDrawer.debug(),
        onOpenChange: (open, details) => {
          this.uiDrawer.beforeOpenChange.emit({ ...details, value: open });
          if (!details.canceled) {
            this.uiDrawer.openChange.emit(open);
          }
        },
        onOpenChangeComplete: (open) => {
          this.uiDrawer.openChangeComplete.emit(open);
        },
        onPayloadChange: (payload, details) => {
          this.uiDrawer.beforePayloadChange.emit({
            ...details,
            value: payload,
          });
          if (!details.canceled) {
            this.uiDrawer.payloadChange.emit(payload);
          }
        },
        onSnapPointChange: (snapPoint, details) => {
          this.uiDrawer.beforeSnapPointChange.emit({
            ...details,
            value: snapPoint,
          });
          if (!details.canceled) {
            this.uiDrawer.snapPointChange.emit(snapPoint);
          }
        },
        onDismissAttempt: (details) => {
          this.uiDrawer.dismissAttempt.emit(details);
        },
      });
    });
  }
}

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
  DrawerPrimitive,
  DrawerSide,
  DrawerSnapPointChange,
  DrawerSnapPointChangeReason,
  DrawerTriggerProps,
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/angular/drawer";
