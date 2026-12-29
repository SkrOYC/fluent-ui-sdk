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
  type MouseEvent,
} from "react";

export type DrawerType = "overlay" | "inline";
export type DrawerPosition = "start" | "end" | "bottom" | "top";
export type DrawerSize = "small" | "medium" | "large" | "full";

interface InlineDrawerContextValue {
  open: boolean;
  setOpen: (next: boolean) => void;
  side: string;
  titleId: string;
  descriptionId: string;
  hasTitle: boolean;
  hasDescription: boolean;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
}

function extractDialogAttrs(source: Record<string, unknown>): Record<string, unknown> {
  const excluded = new Set([
    "initialFocus",
    "finalFocus",
    "keepMounted",
    "container",
    "render",
    "className",
    "style",
    "ref",
    "children",
    "size",
    "separator",
    "aria-labelledby",
    "aria-describedby",
  ]);
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(source)) {
    if (excluded.has(key)) {
      continue;
    }
    if (
      key.startsWith("aria-") ||
      key.startsWith("data-") ||
      key === "id" ||
      key === "title" ||
      key === "role" ||
      key === "lang" ||
      key === "dir"
    ) {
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
      style: _style,
      children,
      onClick,
      ...rest
    } = props;
    return (
      <button
        type="button"
        {...rest}
        aria-expanded={inlineCtx.open}
        className={typeof className === "string" ? className : undefined}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented) {
            inlineCtx.setOpen(!inlineCtx.open);
          }
        }}
      >
        {typeof children === "function" ? null : children}
      </button>
    );
  }
  return <UiDrawerTrigger {...props} />;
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
    const { keepMounted, className, children } = rest;
    if (!inlineCtx.open && !keepMounted) {
      return null;
    }
    const dialogAttrs = extractDialogAttrs(rest);
    return (
      <dialog
        {...dialogAttrs}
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
        className={typeof className === "string" ? className : undefined}
      >
        {typeof children === "function" ? null : children}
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
    const { render: _render, className, style: _style, children, ...headingProps } = props;
    return (
      <h2
        {...headingProps}
        id={inlineCtx.titleId}
        data-fluent="drawer-title"
        className={typeof className === "string" ? className : undefined}
      >
        {typeof children === "function" ? null : children}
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
    const { render: _render, className, style: _style, children, ...paragraphProps } = props;
    return (
      <p
        {...paragraphProps}
        id={inlineCtx.descriptionId}
        data-fluent="drawer-description"
        className={typeof className === "string" ? className : undefined}
      >
        {typeof children === "function" ? null : children}
      </p>
    );
  }
  return <UiDrawerDescription {...props} data-fluent="drawer-description" />;
}

export type DrawerCloseProps = ComponentProps<typeof UiDrawerClose>;
export function DrawerClose(props: DrawerCloseProps) {
  const inlineCtx = useContext(InlineDrawerContext);
  if (inlineCtx) {
    const { render: _render, className, style: _style, children, onClick, ...buttonProps } = props;
    return (
      <button
        type="button"
        {...buttonProps}
        data-fluent="drawer-close"
        className={typeof className === "string" ? className : undefined}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented) {
            inlineCtx.setOpen(false);
          }
        }}
      >
        {typeof children === "function" ? null : children}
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
