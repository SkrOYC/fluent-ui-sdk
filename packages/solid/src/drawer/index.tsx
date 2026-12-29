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
  type DrawerContentState,
  type DrawerProps as UiDrawerProps,
} from "@ui-sdk/solid/drawer";
import {
  Show,
  createContext,
  createEffect,
  createSignal,
  createUniqueId,
  omit,
  useContext,
  type ComponentProps,
} from "solid-js";
import type { JSX } from "@solidjs/web";
import { pickFilteredProps, resolveStyle } from "../internal/index.js";

const INLINE_DIALOG_EXCLUDED = new Set<string>([
  "size",
  "separator",
  "labeled",
  "described",
  "keepMounted",
  "initialFocus",
  "finalFocus",
  "container",
  "render",
  "ref",
  "id",
  "open",
  "aria-modal",
  "aria-labelledby",
  "aria-describedby",
  "hidden",
  "class",
  "style",
  "children",
  "data-fluent",
  "data-type",
  "data-side",
  "data-size",
  "data-separator",
  "data-open",
]);

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom" | "top";
export type DrawerSize = "small" | "medium" | "large" | "full";

interface InlineDrawerContextValue {
  readonly open: () => boolean;
  readonly side: () => string;
  readonly contentId: string;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly hasTitle: () => boolean;
  readonly hasDescription: () => boolean;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
  setOpen: (next: boolean) => void;
}

const InlineDrawerContext = createContext<InlineDrawerContextValue | null>(null);

function toPhysicalSide(side: string): "top" | "right" | "bottom" | "left" {
  if (side === "top" || side === "bottom") {
    return side;
  }
  if (side === "right" || side === "end" || side === "inline-end") {
    return "right";
  }
  return "left";
}

function createInlineContentState(open: boolean, side: string): DrawerContentState {
  return {
    open,
    modal: false,
    nested: false,
    nestedOpen: false,
    stack: 0,
    payload: undefined,
    pending: false,
    snapPoint: null,
    expanded: false,
    dragging: false,
    side: toPhysicalSide(side),
    interactive: true,
  };
}

function makeInlineContext(
  uid: string,
  open: () => boolean,
  side: () => string,
  titleCount: () => number,
  setTitleCount: (fn: (c: number) => number) => void,
  descriptionCount: () => number,
  setDescriptionCount: (fn: (c: number) => number) => void,
  setOpen: (next: boolean) => void,
): InlineDrawerContextValue {
  return {
    open,
    side,
    contentId: `${uid}-content`,
    titleId: `${uid}-title`,
    descriptionId: `${uid}-description`,
    hasTitle: () => titleCount() > 0,
    hasDescription: () => descriptionCount() > 0,
    registerTitle: () => {
      setTitleCount((c) => c + 1);
      return () => setTitleCount((c) => Math.max(0, c - 1));
    },
    registerDescription: () => {
      setDescriptionCount((c) => c + 1);
      return () => setDescriptionCount((c) => Math.max(0, c - 1));
    },
    setOpen,
  };
}

export type DrawerProps = UiDrawerProps & {
  type?: DrawerType;
  position?: DrawerPosition;
};

export function Drawer(props: DrawerProps): JSX.Element {
  const rest = omit(props, "type", "position");
  const uid = createUniqueId();
  const [uncontrolledOpen, setUncontrolledOpen] = createSignal(props.defaultOpen ?? false);
  const [titleCount, setTitleCount] = createSignal(0);
  const [descriptionCount, setDescriptionCount] = createSignal(0);

  const resolvedOpen = () => (props.open !== undefined ? props.open : uncontrolledOpen());
  const resolvedSide = () => props.side ?? props.position ?? "start";

  const setOpen = (next: boolean) => {
    let canceled = false;
    props.onOpenChange?.(next, {
      reason: "imperative",
      source: "programmatic",
      cancel: () => {
        canceled = true;
      },
      get canceled() {
        return canceled;
      },
    });
    if (!canceled && props.open === undefined) {
      setUncontrolledOpen(next);
    }
  };

  const inlineCtx = makeInlineContext(
    uid,
    resolvedOpen,
    resolvedSide,
    titleCount,
    setTitleCount,
    descriptionCount,
    setDescriptionCount,
    setOpen,
  );

  return (
    <Show
      when={(props.type ?? "overlay") === "inline"}
      fallback={<UiDrawer {...rest} modal={props.modal ?? true} side={resolvedSide()} />}
    >
      <InlineDrawerContext value={inlineCtx}>{props.children}</InlineDrawerContext>
    </Show>
  );
}

export type DrawerTriggerProps = ComponentProps<typeof UiDrawerTrigger>;
export function DrawerTrigger(props: DrawerTriggerProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const triggerRest = omit(
      props,
      "controller",
      "payload",
      "shortcut",
      "focusableWhenDisabled",
      "render",
      "class",
      "style",
      "children",
      "onClick",
    );
    const triggerState = () => ({ open: inlineCtx.open(), disabled: Boolean(props.disabled) });
    const styleSpread = () => {
      const resolved = resolveStyle(props.style, triggerState());
      return resolved !== undefined ? { style: resolved } : {};
    };
    return (
      <button
        type="button"
        {...triggerRest}
        {...styleSpread()}
        data-fluent="drawer-trigger"
        data-open={inlineCtx.open() ? "" : undefined}
        aria-expanded={inlineCtx.open() ? "true" : "false"}
        aria-controls={inlineCtx.contentId}
        class={typeof props.class === "function" ? props.class(triggerState()) : props.class}
        onClick={(event) => {
          if (typeof props.onClick === "function") {
            props.onClick(event);
          }
          if (!event.defaultPrevented) {
            inlineCtx.setOpen(!inlineCtx.open());
          }
        }}
      >
        {typeof props.children === "function" ? props.children(triggerState()) : props.children}
      </button>
    );
  }
  return <UiDrawerTrigger {...props} data-fluent="drawer-trigger" />;
}

export type DrawerBackdropProps = ComponentProps<typeof UiDrawerBackdrop>;
export function DrawerBackdrop(props: DrawerBackdropProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    return null;
  }
  return <UiDrawerBackdrop {...props} data-fluent="drawer-backdrop" />;
}

export type DrawerContentProps = ComponentProps<typeof UiDrawerContent> & {
  size?: DrawerSize;
  separator?: boolean;
  labeled?: boolean;
  described?: boolean;
};

export function DrawerContent(props: DrawerContentProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  const overlayRest = omit(props, "size", "separator", "labeled", "described");
  if (inlineCtx) {
    const inlineDialogAttrs = () => pickFilteredProps(props, INLINE_DIALOG_EXCLUDED);
    const contentState = () => createInlineContentState(inlineCtx.open(), inlineCtx.side());
    const styleSpread = () => {
      const resolved = resolveStyle(props.style, contentState());
      return resolved !== undefined ? { style: resolved } : {};
    };
    return (
      <Show when={inlineCtx.open() || props.keepMounted}>
        <dialog
          {...inlineDialogAttrs()}
          {...styleSpread()}
          id={props.id ?? inlineCtx.contentId}
          open={inlineCtx.open()}
          aria-modal="false"
          aria-labelledby={
            props["aria-labelledby"] ??
            (inlineCtx.hasTitle() || props.labeled ? inlineCtx.titleId : undefined)
          }
          aria-describedby={
            props["aria-describedby"] ??
            (inlineCtx.hasDescription() || props.described ? inlineCtx.descriptionId : undefined)
          }
          hidden={!inlineCtx.open() || undefined}
          data-fluent="drawer-content"
          data-type="inline"
          data-side={inlineCtx.side()}
          data-size={props.size ?? "small"}
          data-separator={props.separator ? "true" : undefined}
          data-open={inlineCtx.open() ? "" : undefined}
          class={typeof props.class === "function" ? props.class(contentState()) : props.class}
        >
          {typeof props.children === "function" ? props.children(contentState()) : props.children}
        </dialog>
      </Show>
    );
  }
  return (
    <UiDrawerContent
      {...overlayRest}
      data-fluent="drawer-content"
      data-size={props.size ?? "small"}
      data-separator={props.separator ? "true" : undefined}
    />
  );
}

export type DrawerHandleProps = ComponentProps<typeof UiDrawerHandle>;
export function DrawerHandle(props: DrawerHandleProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    return null;
  }
  return <UiDrawerHandle {...props} data-fluent="drawer-handle" />;
}

export type DrawerTitleProps = ComponentProps<typeof UiDrawerTitle>;
export function DrawerTitle(props: DrawerTitleProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const titleRest = omit(props, "render", "id", "class", "style", "children");
    const styleSpread = () => {
      const resolved = resolveStyle(props.style, {});
      return resolved !== undefined ? { style: resolved } : {};
    };
    createEffect(
      () => true,
      () => inlineCtx.registerTitle(),
    );
    return (
      <h2
        {...titleRest}
        {...styleSpread()}
        id={props.id ?? inlineCtx.titleId}
        data-fluent="drawer-title"
        class={typeof props.class === "function" ? props.class({}) : props.class}
      >
        {typeof props.children === "function" ? props.children({}) : props.children}
      </h2>
    );
  }
  return <UiDrawerTitle {...props} data-fluent="drawer-title" />;
}

export type DrawerDescriptionProps = ComponentProps<typeof UiDrawerDescription>;
export function DrawerDescription(props: DrawerDescriptionProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const descRest = omit(props, "render", "id", "class", "style", "children");
    const styleSpread = () => {
      const resolved = resolveStyle(props.style, {});
      return resolved !== undefined ? { style: resolved } : {};
    };
    createEffect(
      () => true,
      () => inlineCtx.registerDescription(),
    );
    return (
      <p
        {...descRest}
        {...styleSpread()}
        id={props.id ?? inlineCtx.descriptionId}
        data-fluent="drawer-description"
        class={typeof props.class === "function" ? props.class({}) : props.class}
      >
        {typeof props.children === "function" ? props.children({}) : props.children}
      </p>
    );
  }
  return <UiDrawerDescription {...props} data-fluent="drawer-description" />;
}

export type DrawerCloseProps = ComponentProps<typeof UiDrawerClose>;
export function DrawerClose(props: DrawerCloseProps): JSX.Element {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const closeRest = omit(props, "render", "value", "class", "style", "children", "onClick");
    const closeState = { pending: false, error: null };
    const styleSpread = () => {
      const resolved = resolveStyle(props.style, closeState);
      return resolved !== undefined ? { style: resolved } : {};
    };
    return (
      <button
        type="button"
        {...closeRest}
        {...styleSpread()}
        data-fluent="drawer-close"
        class={typeof props.class === "function" ? props.class(closeState) : props.class}
        onClick={(event) => {
          if (typeof props.onClick === "function") {
            props.onClick(event);
          }
          if (!event.defaultPrevented) {
            inlineCtx.setOpen(false);
          }
        }}
      >
        {typeof props.children === "function" ? props.children(closeState) : props.children}
      </button>
    );
  }
  return <UiDrawerClose {...props} data-fluent="drawer-close" />;
}

export { DrawerOutlet, DrawerShortcut, createDrawerController, sheetPhysics };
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
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/solid/drawer";
