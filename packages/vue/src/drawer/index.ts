import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useId,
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

function omitInlineDialogNonDomAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const excluded = new Set([
    "initialFocus",
    "finalFocus",
    "keepMounted",
    "container",
    "aria-labelledby",
    "aria-describedby",
    "snapPoints",
    "defaultSnapPoint",
    "snapPoint",
    "dismissible",
    "physics",
    "swipeDirection",
    "dragHandleOnly",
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

    const resolvedOpen = computed(() =>
      props.open !== undefined ? props.open : uncontrolledOpen.value,
    );
    const resolvedSide = computed(() => props.side ?? props.position);

    const setOpen = (next: boolean) => {
      let canceled = false;
      const onOpenChange = attrs["onOpenChange"];
      if (typeof onOpenChange === "function") {
        onOpenChange(next, {
          reason: "imperative",
          source: "programmatic",
          cancel: () => {
            canceled = true;
          },
          get canceled() {
            return canceled;
          },
        });
      }
      const onUpdateOpen = attrs["onUpdate:open"];
      if (!canceled && typeof onUpdateOpen === "function") {
        onUpdateOpen(next);
      }
      if (!canceled && props.open === undefined) {
        uncontrolledOpen.value = next;
      }
    };

    if (props.type === "inline") {
      provide(INLINE_DRAWER_KEY, {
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
    }

    return () => {
      if (props.type === "inline") {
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
      if (inlineCtx) {
        const {
          controller: _controller,
          payload: _payload,
          shortcut: _shortcut,
          focusableWhenDisabled: _fwd,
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
              if (typeof onClick === "function") {
                onClick(event);
              }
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
      if (inlineCtx) {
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
      if (inlineCtx) {
        const keepMounted = Boolean(attrs["keepMounted"]);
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
      if (inlineCtx) {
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
    let unregister: (() => void) | undefined;
    onMounted(() => {
      unregister = inlineCtx?.registerTitle();
    });
    onBeforeUnmount(() => {
      unregister?.();
    });
    return () => {
      if (inlineCtx) {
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
    let unregister: (() => void) | undefined;
    onMounted(() => {
      unregister = inlineCtx?.registerDescription();
    });
    onBeforeUnmount(() => {
      unregister?.();
    });
    return () => {
      if (inlineCtx) {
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
      if (inlineCtx) {
        const { onClick, ...rest } = attrs;
        return h(
          "button",
          {
            type: "button",
            ...rest,
            "data-fluent": "drawer-close",
            onClick: (event: MouseEvent) => {
              if (typeof onClick === "function") {
                onClick(event);
              }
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
