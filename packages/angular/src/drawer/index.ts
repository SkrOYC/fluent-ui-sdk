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
  DrawerTrigger as UiDrawerTrigger,
  createDrawerController,
  sheetPhysics,
} from "@ui-sdk/angular/drawer";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom" | "top";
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
    let appliedDrawerType = false;
    effect(() => {
      const drawerType = this.type();
      if (drawerType === undefined && !appliedDrawerType) {
        return;
      }
      appliedDrawerType = drawerType !== undefined;

      const resolvedModal = this.uiDrawer.modal() ?? (drawerType ?? "overlay") === "overlay";
      const resolvedSide = this.uiDrawer.side();
      const opts: Parameters<typeof this.uiDrawer.handle.instance.setOptions>[0] = {
        id: this.uiDrawer.handle.instance.id,
        modal: resolvedModal,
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
      };
      const open = this.uiDrawer.open();
      if (open !== undefined) opts.open = open;
      const defaultOpen = this.uiDrawer.defaultOpen();
      if (defaultOpen !== undefined) opts.defaultOpen = defaultOpen;
      const closeOnOutsidePress = this.uiDrawer.closeOnOutsidePress();
      if (closeOnOutsidePress !== undefined) opts.closeOnOutsidePress = closeOnOutsidePress;
      const dismissible = this.uiDrawer.dismissible();
      if (dismissible !== undefined) opts.dismissible = dismissible;
      const persistentElements = this.uiDrawer.persistentElements();
      if (persistentElements !== undefined) opts.persistentElements = persistentElements;
      const pendingAnnouncement = this.uiDrawer.pendingAnnouncement();
      if (pendingAnnouncement !== undefined) opts.pendingAnnouncement = pendingAnnouncement;
      const controller = this.uiDrawer.controller();
      if (controller !== undefined) opts.controller = controller;
      const snapPoints = this.uiDrawer.snapPoints();
      if (snapPoints !== undefined) opts.snapPoints = snapPoints;
      const snapPoint = this.uiDrawer.snapPoint();
      if (snapPoint !== undefined) opts.snapPoint = snapPoint;
      const defaultSnapPoint = this.uiDrawer.defaultSnapPoint();
      if (defaultSnapPoint !== undefined) opts.defaultSnapPoint = defaultSnapPoint;
      if (resolvedSide !== undefined) opts.side = resolvedSide;
      const modalAbove = this.uiDrawer.modalAbove();
      if (modalAbove !== undefined) opts.modalAbove = modalAbove;
      const driver = this.uiDrawer.driver();
      if (driver !== undefined) opts.driver = driver;
      const expandOnScroll = this.uiDrawer.expandOnScroll();
      if (expandOnScroll !== undefined) opts.expandOnScroll = expandOnScroll;
      const physics = this.uiDrawer.physics();
      if (physics !== undefined) opts.physics = physics;
      const themeColor = this.uiDrawer.themeColor();
      if (themeColor !== undefined) opts.themeColor = themeColor;
      const preventEdgeSwipe = this.uiDrawer.preventEdgeSwipe();
      if (preventEdgeSwipe !== undefined) opts.preventEdgeSwipe = preventEdgeSwipe;
      const debug = this.uiDrawer.debug();
      if (debug !== undefined) opts.debug = debug;
      this.uiDrawer.handle.instance.setOptions(opts);
    });
  }
}

@Directive({
  selector: "[fluentDrawerTrigger]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDrawerTrigger,
      inputs: ["disabled", "focusableWhenDisabled", "payload", "shortcut", "controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'drawer-trigger'",
  },
})
export class DrawerTrigger {}

@Directive({
  selector: "[fluentDrawerBackdrop]",
  standalone: true,
  hostDirectives: [{ directive: UiDrawerBackdrop }],
  host: {
    "[attr.data-fluent]": "'drawer-backdrop'",
    "[attr.hidden]": "isInline() ? '' : null",
  },
})
export class DrawerBackdrop {
  private readonly drawer = inject(Drawer, { optional: true });
  protected isInline(): boolean {
    return this.drawer?.type() === "inline";
  }
}

@Directive({
  selector: "[fluentDrawerContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiDrawerContent,
      inputs: ["initialFocus", "finalFocus", "keepMounted", "container", "uiDrawerContent"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'drawer-content'",
    "[attr.data-type]": "drawerType()",
    "[attr.data-size]": "size()",
    "[attr.data-separator]": "separator() ? 'true' : null",
  },
})
export class DrawerContent {
  readonly size = input<DrawerSize>("small");
  readonly separator = input<boolean>(false);
  private readonly drawer = inject(Drawer, { optional: true });
  protected drawerType(): DrawerType {
    return this.drawer?.type() ?? "overlay";
  }
}

@Directive({
  selector: "[fluentDrawerHandle]",
  standalone: true,
  hostDirectives: [{ directive: UiDrawerHandle }],
  host: {
    "[attr.data-fluent]": "'drawer-handle'",
    "[attr.hidden]": "isInline() ? '' : null",
  },
})
export class DrawerHandle {
  private readonly drawer = inject(Drawer, { optional: true });
  protected isInline(): boolean {
    return this.drawer?.type() === "inline";
  }
}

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

export { DrawerOutlet, DrawerShortcut, createDrawerController, sheetPhysics };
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
