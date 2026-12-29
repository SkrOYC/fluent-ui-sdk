import {
  computed,
  defineComponent,
  h,
  inject,
  provide,
  ref,
  useId,
  watchEffect,
  type ComputedRef,
  type InjectionKey,
  type PropType,
} from "vue";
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
} from "@ui-sdk/vue/drawer";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom" | "top";
export type DrawerSize = "small" | "medium" | "large" | "full";

interface InlineDrawerContextValue {
  readonly active: ComputedRef<boolean>;
  readonly open: ComputedRef<boolean>;
  readonly side: ComputedRef<string>;
  readonly contentId: string;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly hasTitle: ComputedRef<boolean>;
  readonly hasDescription: ComputedRef<boolean>;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
  setOpen: (next: boolean) => void;
}

const INLINE_DRAWER_KEY: InjectionKey<InlineDrawerContextValue> = Symbol("fluent-inline-drawer");

function invokeListener(listener: unknown, ...args: unknown[]): void {
  if (typeof listener === "function") {
    listener(...args);
    return;
  }
  if (Array.isArray(listener)) {
    for (const fn of listener) {
      if (typeof fn === "function") {
        fn(...args);
      }
    }
  }
}

function omitInlineDialogNonDomAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const excluded = new Set([
    "initialFocus",
    "initial-focus",
    "finalFocus",
    "final-focus",
    "keepMounted",
    "keep-mounted",
    "container",
    "aria-labelledby",
    "aria-describedby",
    "snapPoints",
    "snap-points",
    "defaultSnapPoint",
    "default-snap-point",
    "snapPoint",
    "snap-point",
    "dismissible",
    "physics",
    "swipeDirection",
    "swipe-direction",
    "dragHandleOnly",
    "drag-handle-only",
  ]);
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (!excluded.has(key)) {
      result[key] = value;
    }
  }
  return result;
}

export const Drawer = defineComponent({
  name: "FluentDrawer",
  inheritAttrs: false,
  props: {
    type: {
      type: String as PropType<DrawerType>,
      default: "overlay",
    },
    position: {
      type: String as PropType<DrawerPosition>,
      default: "start",
    },
    modal: {
      type: [Boolean, String] as PropType<boolean | "trap-focus">,
      default: undefined,
    },
    side: {
      type: String as PropType<DrawerPosition | "left" | "right" | "top">,
      default: undefined,
    },
    open: {
      type: Boolean,
      default: undefined,
    },
    defaultOpen: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { attrs, slots }) {
    const uid = useId();
    const uncontrolledOpen = ref(props.defaultOpen);
    const titleCount = ref(0);
    const descriptionCount = ref(0);

    const active = computed(() => props.type === "inline");
    const resolvedOpen = computed(() =>
      props.open !== undefined ? props.open : uncontrolledOpen.value,
    );
    const resolvedSide = computed(() => props.side ?? props.position);

    const setOpen = (next: boolean) => {
      let canceled = false;
      invokeListener(attrs["onOpenChange"], next, {
        reason: "imperative",
        source: "programmatic",
        cancel: () => {
          canceled = true;
        },
        get canceled() {
          return canceled;
        },
      });
      if (!canceled) {
        invokeListener(attrs["onUpdate:open"], next);
      }
      if (!canceled && props.open === undefined) {
        uncontrolledOpen.value = next;
      }
    };

    provide(INLINE_DRAWER_KEY, {
      active,
      open: resolvedOpen,
      side: resolvedSide,
      contentId: `${uid}-content`,
      titleId: `${uid}-title`,
      descriptionId: `${uid}-description`,
      hasTitle: computed(() => titleCount.value > 0),
      hasDescription: computed(() => descriptionCount.value > 0),
      registerTitle: () => {
        titleCount.value += 1;
        return () => {
          titleCount.value = Math.max(0, titleCount.value - 1);
        };
      },
      registerDescription: () => {
        descriptionCount.value += 1;
        return () => {
          descriptionCount.value = Math.max(0, descriptionCount.value - 1);
        };
      },
      setOpen,
    });

    return () => {
      if (active.value) {
        return slots["default"]?.();
      }
      return h(
        UiDrawer,
        {
          ...attrs,
          ...(props.open !== undefined ? { open: props.open } : {}),
          defaultOpen: props.defaultOpen,
          modal: props.modal ?? true,
          side: resolvedSide.value,
        },
        slots,
      );
    };
  },
});

export const DrawerTrigger = defineComponent({
  name: "FluentDrawerTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    return () => {
      if (inlineCtx?.active.value) {
        const {
          controller: _controller,
          payload: _payload,
          shortcut: _shortcut,
          focusableWhenDisabled: _fwd,
          "focusable-when-disabled": _fwdKebab,
          onClick,
          ...rest
        } = attrs;
        return h(
          "button",
          {
            type: "button",
            ...rest,
            "data-fluent": "drawer-trigger",
            "data-open": inlineCtx.open.value ? "" : undefined,
            "aria-expanded": inlineCtx.open.value,
            "aria-controls": inlineCtx.contentId,
            onClick: (event: MouseEvent) => {
              invokeListener(onClick, event);
              if (!event.defaultPrevented) {
                inlineCtx.setOpen(!inlineCtx.open.value);
              }
            },
          },
          slots["default"]?.(),
        );
      }
      return h(UiDrawerTrigger, { ...attrs, "data-fluent": "drawer-trigger" }, slots);
    };
  },
});

export const DrawerBackdrop = defineComponent({
  name: "FluentDrawerBackdrop",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    return () => {
      if (inlineCtx?.active.value) {
        return null;
      }
      return h(UiDrawerBackdrop, { ...attrs, "data-fluent": "drawer-backdrop" }, slots);
    };
  },
});

export const DrawerContent = defineComponent({
  name: "FluentDrawerContent",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<DrawerSize>,
      default: "small",
    },
    separator: {
      type: Boolean,
      default: false,
    },
    labeled: {
      type: Boolean,
      default: false,
    },
    described: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    return () => {
      if (inlineCtx?.active.value) {
        const rawKeepMounted = attrs["keepMounted"] ?? attrs["keep-mounted"];
        const keepMounted = rawKeepMounted === "" || Boolean(rawKeepMounted);
        if (!inlineCtx.open.value && !keepMounted) {
          return null;
        }
        const dialogAttrs = omitInlineDialogNonDomAttrs(attrs);
        return h(
          "dialog",
          {
            ...dialogAttrs,
            id: typeof attrs["id"] === "string" ? attrs["id"] : inlineCtx.contentId,
            open: inlineCtx.open.value,
            "aria-modal": "false",
            "aria-labelledby":
              attrs["aria-labelledby"] ??
              (inlineCtx.hasTitle.value || props.labeled ? inlineCtx.titleId : undefined),
            "aria-describedby":
              attrs["aria-describedby"] ??
              (inlineCtx.hasDescription.value || props.described
                ? inlineCtx.descriptionId
                : undefined),
            hidden: !inlineCtx.open.value || undefined,
            "data-fluent": "drawer-content",
            "data-type": "inline",
            "data-side": inlineCtx.side.value,
            "data-size": props.size,
            "data-separator": props.separator ? "true" : undefined,
            "data-open": inlineCtx.open.value ? "" : undefined,
          },
          slots["default"]?.(),
        );
      }
      return h(
        UiDrawerContent,
        {
          ...attrs,
          "data-fluent": "drawer-content",
          "data-size": props.size,
          "data-separator": props.separator ? "true" : undefined,
        },
        slots,
      );
    };
  },
});

export const DrawerHandle = defineComponent({
  name: "FluentDrawerHandle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    return () => {
      if (inlineCtx?.active.value) {
        return null;
      }
      return h(UiDrawerHandle, { ...attrs, "data-fluent": "drawer-handle" }, slots);
    };
  },
});

export const DrawerTitle = defineComponent({
  name: "FluentDrawerTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    watchEffect((onCleanup) => {
      if (!inlineCtx?.active.value) {
        return;
      }
      const unregister = inlineCtx.registerTitle();
      onCleanup(unregister);
    });
    return () => {
      if (inlineCtx?.active.value) {
        return h(
          "h2",
          {
            ...attrs,
            id: typeof attrs["id"] === "string" ? attrs["id"] : inlineCtx.titleId,
            "data-fluent": "drawer-title",
          },
          slots["default"]?.(),
        );
      }
      return h(UiDrawerTitle, { ...attrs, "data-fluent": "drawer-title" }, slots);
    };
  },
});

export const DrawerDescription = defineComponent({
  name: "FluentDrawerDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    watchEffect((onCleanup) => {
      if (!inlineCtx?.active.value) {
        return;
      }
      const unregister = inlineCtx.registerDescription();
      onCleanup(unregister);
    });
    return () => {
      if (inlineCtx?.active.value) {
        return h(
          "p",
          {
            ...attrs,
            id: typeof attrs["id"] === "string" ? attrs["id"] : inlineCtx.descriptionId,
            "data-fluent": "drawer-description",
          },
          slots["default"]?.(),
        );
      }
      return h(UiDrawerDescription, { ...attrs, "data-fluent": "drawer-description" }, slots);
    };
  },
});

export const DrawerClose = defineComponent({
  name: "FluentDrawerClose",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const inlineCtx = inject(INLINE_DRAWER_KEY, null);
    return () => {
      if (inlineCtx?.active.value) {
        const { onClick, ...rest } = attrs;
        return h(
          "button",
          {
            type: "button",
            ...rest,
            "data-fluent": "drawer-close",
            onClick: (event: MouseEvent) => {
              invokeListener(onClick, event);
              if (!event.defaultPrevented) {
                inlineCtx.setOpen(false);
              }
            },
          },
          slots["default"]?.(),
        );
      }
      return h(UiDrawerClose, { ...attrs, "data-fluent": "drawer-close" }, slots);
    };
  },
});

export { DrawerOutlet, DrawerShortcut, createDrawerController, sheetPhysics };
export type {
  DrawerApi,
  DrawerBackdropState,
  DrawerContentProps,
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
} from "@ui-sdk/vue/drawer";
