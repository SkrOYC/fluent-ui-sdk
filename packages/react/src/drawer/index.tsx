"use client";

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
} from "@ui-sdk/react/drawer";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom" | "top";
export type DrawerSize = "small" | "medium" | "large" | "full";

interface InlineDrawerContextValue {
  open: boolean;
  setOpen: (next: boolean) => void;
  side: string;
  contentId: string;
  titleId: string;
  descriptionId: string;
  hasTitle: boolean;
  hasDescription: boolean;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
}

function toPhysicalSide(side: string): "top" | "right" | "bottom" | "left" {
  if (side === "top" || side === "bottom") {
    return side;
  }
  if (side === "right" || side === "end" || side === "inline-end") {
    return "right";
  }
  return "left";
}

function createInlineContentState<Payload>(
  open: boolean,
  side: string,
): DrawerContentState<Payload> {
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

function resolveClassName<S>(
  value: string | ((state: S) => string | undefined) | undefined,
  state: S,
): string | undefined {
  return typeof value === "function" ? value(state) : value;
}

function resolveStyle<S>(
  value: CSSProperties | ((state: S) => CSSProperties | undefined) | undefined,
  state: S,
): CSSProperties | undefined {
  return typeof value === "function" ? value(state) : value;
}

function resolveChildren<S>(
  value: ReactNode | ((state: S) => ReactNode) | undefined,
  state: S,
): ReactNode {
  return typeof value === "function" ? value(state) : value;
}

function omitInlineDialogNonDomProps(source: Record<string, unknown>): Record<string, unknown> {
  const excluded = new Set([
    "initialFocus",
    "finalFocus",
    "keepMounted",
    "container",
    "render",
    "className",
    "style",
    "children",
    "size",
    "separator",
    "aria-labelledby",
    "aria-describedby",
    "snapPoints",
    "defaultSnapPoint",
    "snapPoint",
    "onSnapPointChange",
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

const InlineDrawerContext = createContext<InlineDrawerContextValue | null>(null);

export type DrawerProps = UiDrawerProps & {
  type?: DrawerType;
  position?: DrawerPosition;
};

export function Drawer({
  type = "overlay",
  position = "start",
  modal,
  side,
  ...rest
}: DrawerProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(rest.defaultOpen ?? false);
  const [titleCount, setTitleCount] = useState(0);
  const [descriptionCount, setDescriptionCount] = useState(0);
  const id = useId();
  const { open, onOpenChange } = rest;
  const resolvedOpen = open ?? uncontrolledOpen;
  const resolvedSide = side ?? position;

  const setOpen = useCallback(
    (next: boolean) => {
      let canceled = false;
      onOpenChange?.(next, {
        reason: "imperative",
        source: "programmatic",
        cancel: () => {
          canceled = true;
        },
        get canceled() {
          return canceled;
        },
      });
      if (!canceled && open === undefined) {
        setUncontrolledOpen(next);
      }
    },
    [open, onOpenChange],
  );

  const registerTitle = useCallback(() => {
    setTitleCount((count) => count + 1);
    return () => {
      setTitleCount((count) => Math.max(0, count - 1));
    };
  }, []);

  const registerDescription = useCallback(() => {
    setDescriptionCount((count) => count + 1);
    return () => {
      setDescriptionCount((count) => Math.max(0, count - 1));
    };
  }, []);

  const inlineValue = useMemo<InlineDrawerContextValue>(
    () => ({
      open: resolvedOpen,
      setOpen,
      side: resolvedSide,
      contentId: `${id}-content`,
      titleId: `${id}-title`,
      descriptionId: `${id}-description`,
      hasTitle: titleCount > 0,
      hasDescription: descriptionCount > 0,
      registerTitle,
      registerDescription,
    }),
    [
      resolvedOpen,
      setOpen,
      resolvedSide,
      id,
      titleCount,
      descriptionCount,
      registerTitle,
      registerDescription,
    ],
  );

  if (type === "inline") {
    return (
      <InlineDrawerContext.Provider value={inlineValue}>
        {rest.children}
      </InlineDrawerContext.Provider>
    );
  }

  return <UiDrawer {...rest} modal={modal ?? true} side={resolvedSide} />;
}

export type DrawerTriggerProps = ComponentProps<typeof UiDrawerTrigger>;
export function DrawerTrigger(props: DrawerTriggerProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const {
      controller: _controller,
      payload: _payload,
      shortcut: _shortcut,
      focusableWhenDisabled: _fwd,
      render: _render,
      className,
      style,
      children,
      onClick,
      ...rest
    } = props;
    const state = { open: inlineCtx.open, disabled: Boolean(rest.disabled) };
    const resolvedStyle = resolveStyle(style, state);
    return (
      <button
        type="button"
        {...rest}
        {...(resolvedStyle !== undefined ? { style: resolvedStyle } : {})}
        data-fluent="drawer-trigger"
        data-open={inlineCtx.open ? "" : undefined}
        aria-expanded={inlineCtx.open}
        aria-controls={inlineCtx.contentId}
        className={resolveClassName(className, state)}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented) {
            inlineCtx.setOpen(!inlineCtx.open);
          }
        }}
      >
        {resolveChildren(children, state)}
      </button>
    );
  }
  return <UiDrawerTrigger {...props} data-fluent="drawer-trigger" />;
}

export type DrawerBackdropProps = ComponentProps<typeof UiDrawerBackdrop>;
export function DrawerBackdrop(props: DrawerBackdropProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    return null;
  }
  return <UiDrawerBackdrop {...props} data-fluent="drawer-backdrop" />;
}

export type DrawerContentProps<Payload = unknown> = ComponentProps<
  typeof UiDrawerContent<Payload>
> & {
  size?: DrawerSize;
  separator?: boolean;
};

export function DrawerContent<Payload = unknown>({
  size = "small",
  separator = false,
  ...rest
}: DrawerContentProps<Payload>) {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const { keepMounted, className, style, children } = rest;
    if (!inlineCtx.open && !keepMounted) {
      return null;
    }
    const state = createInlineContentState<Payload>(inlineCtx.open, inlineCtx.side);
    const dialogAttrs = omitInlineDialogNonDomProps(rest);
    const resolvedStyle = resolveStyle(style, state);
    return (
      <dialog
        {...dialogAttrs}
        {...(resolvedStyle !== undefined ? { style: resolvedStyle } : {})}
        id={rest.id ?? inlineCtx.contentId}
        open={inlineCtx.open}
        aria-modal="false"
        aria-labelledby={
          rest["aria-labelledby"] ?? (inlineCtx.hasTitle ? inlineCtx.titleId : undefined)
        }
        aria-describedby={
          rest["aria-describedby"] ??
          (inlineCtx.hasDescription ? inlineCtx.descriptionId : undefined)
        }
        hidden={!inlineCtx.open || undefined}
        data-fluent="drawer-content"
        data-type="inline"
        data-side={inlineCtx.side}
        data-size={size}
        data-separator={separator ? "true" : undefined}
        data-open={inlineCtx.open ? "" : undefined}
        className={resolveClassName(className, state)}
      >
        {resolveChildren(children, state)}
      </dialog>
    );
  }
  return (
    <UiDrawerContent
      {...rest}
      data-fluent="drawer-content"
      data-size={size}
      data-separator={separator ? "true" : undefined}
    />
  );
}

export type DrawerHandleProps = ComponentProps<typeof UiDrawerHandle>;
export function DrawerHandle(props: DrawerHandleProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    return null;
  }
  return <UiDrawerHandle {...props} data-fluent="drawer-handle" />;
}

export type DrawerTitleProps = ComponentProps<typeof UiDrawerTitle>;
export function DrawerTitle(props: DrawerTitleProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  const registerTitle = inlineCtx?.registerTitle;
  useEffect(() => {
    if (!registerTitle) {
      return undefined;
    }
    return registerTitle();
  }, [registerTitle]);

  if (inlineCtx) {
    const { render: _render, className, style, children, ...headingProps } = props;
    const state = {};
    const resolvedStyle = resolveStyle(style, state);
    return (
      <h2
        {...headingProps}
        {...(resolvedStyle !== undefined ? { style: resolvedStyle } : {})}
        id={headingProps.id ?? inlineCtx.titleId}
        data-fluent="drawer-title"
        className={resolveClassName(className, state)}
      >
        {resolveChildren(children, state)}
      </h2>
    );
  }
  return <UiDrawerTitle {...props} data-fluent="drawer-title" />;
}

export type DrawerDescriptionProps = ComponentProps<typeof UiDrawerDescription>;
export function DrawerDescription(props: DrawerDescriptionProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  const registerDescription = inlineCtx?.registerDescription;
  useEffect(() => {
    if (!registerDescription) {
      return undefined;
    }
    return registerDescription();
  }, [registerDescription]);

  if (inlineCtx) {
    const { render: _render, className, style, children, ...paragraphProps } = props;
    const state = {};
    const resolvedStyle = resolveStyle(style, state);
    return (
      <p
        {...paragraphProps}
        {...(resolvedStyle !== undefined ? { style: resolvedStyle } : {})}
        id={paragraphProps.id ?? inlineCtx.descriptionId}
        data-fluent="drawer-description"
        className={resolveClassName(className, state)}
      >
        {resolveChildren(children, state)}
      </p>
    );
  }
  return <UiDrawerDescription {...props} data-fluent="drawer-description" />;
}

export type DrawerCloseProps = ComponentProps<typeof UiDrawerClose>;
export function DrawerClose(props: DrawerCloseProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const { render: _render, className, style, children, onClick, ...buttonProps } = props;
    const state = { pending: false, error: undefined };
    const resolvedStyle = resolveStyle(style, state);
    return (
      <button
        type="button"
        {...buttonProps}
        {...(resolvedStyle !== undefined ? { style: resolvedStyle } : {})}
        data-fluent="drawer-close"
        className={resolveClassName(className, state)}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented) {
            inlineCtx.setOpen(false);
          }
        }}
      >
        {resolveChildren(children, state)}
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
} from "@ui-sdk/react/drawer";
