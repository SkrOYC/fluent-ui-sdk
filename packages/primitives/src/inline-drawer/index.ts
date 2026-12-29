import { createChange, definePrimitive, type ChangeDetails } from "@ui-sdk/core";

export type InlineDrawerPosition = "start" | "end" | "bottom" | "top" | "left" | "right";
export type InlineDrawerSize = "small" | "medium" | "large" | "full";
export type InlineDrawerChangeReason = "open" | "close" | "toggle" | "set-open";

export interface InlineDrawerOptions {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: (open: boolean, details: ChangeDetails<InlineDrawerChangeReason>) => void;
  position?: InlineDrawerPosition | undefined;
  size?: InlineDrawerSize | undefined;
  separator?: boolean | undefined;
  labeled?: boolean | undefined;
  described?: boolean | undefined;
}

export interface InlineDrawerState {
  open: boolean;
  position: InlineDrawerPosition;
  size: InlineDrawerSize;
  separator: boolean;
  labeled: boolean | undefined;
  described: boolean | undefined;
  titleMounted: boolean;
  descriptionMounted: boolean;
}

export const inlineDrawer = definePrimitive({
  name: "inline-drawer",
  options: {
    open: "boolean",
    defaultOpen: "boolean",
    onOpenChange: "callback",
    position: "string",
    size: "string",
    separator: "boolean",
    labeled: "boolean",
    described: "boolean",
  },
  controlled: ["open"],
  state: (options: InlineDrawerOptions): InlineDrawerState => ({
    open: options.open ?? options.defaultOpen ?? false,
    position: options.position ?? "start",
    size: options.size ?? "small",
    separator: options.separator ?? false,
    labeled: options.labeled,
    described: options.described,
    titleMounted: false,
    descriptionMounted: false,
  }),
  sync: (options): Partial<InlineDrawerState> => {
    const next: Partial<InlineDrawerState> = {};
    if (options.open !== undefined) next.open = options.open;
    if (options.position !== undefined) next.position = options.position;
    if (options.size !== undefined) next.size = options.size;
    if (options.separator !== undefined) next.separator = options.separator;
    if (options.labeled !== undefined) next.labeled = options.labeled;
    if (options.described !== undefined) next.described = options.described;
    return next;
  },
  api: (context) => {
    const change = createChange(context);

    const open = (event?: Event): boolean => {
      if (context.store.get().open) {
        return false;
      }
      return change("open", true, { reason: "open", event });
    };

    const close = (event?: Event): boolean => {
      if (!context.store.get().open) {
        return false;
      }
      return change("open", false, { reason: "close", event });
    };

    const toggle = (event?: Event): boolean => {
      const nextOpen = !context.store.get().open;
      return change("open", nextOpen, { reason: "toggle", event });
    };

    const setOpen = (nextOpen: boolean, event?: Event): boolean => {
      if (context.store.get().open === nextOpen) {
        return false;
      }
      return change("open", nextOpen, { reason: "set-open", event });
    };

    return {
      open,
      close,
      toggle,
      setOpen,
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "data-fluent": "drawer",
        "data-type": "inline",
        "data-state": state.open ? "open" : "closed",
        "data-side": state.position,
        "data-size": state.size,
        "data-separator": state.separator ? "true" : undefined,
      }),
    }),
    trigger: slot({
      role: "button",
      focus: "native",
      attrs: (state, { id }) => ({
        type: "button",
        "aria-expanded": String(state.open),
        "aria-controls": `${id}-content`,
        "data-fluent": "drawer-trigger",
        "data-state": state.open ? "open" : "closed",
      }),
      press: ({ api }, event) => {
        api.toggle(event);
      },
    }),
    content: slot({
      attrs: (state, { id }) => {
        const hasTitle = state.labeled ?? state.titleMounted;
        const hasDescription = state.described ?? state.descriptionMounted;
        return {
          id: `${id}-content`,
          role: "region",
          "aria-labelledby": hasTitle ? `${id}-title` : undefined,
          "aria-describedby": hasDescription ? `${id}-description` : undefined,
          "data-fluent": "drawer-content",
          "data-type": "inline",
          "data-side": state.position,
          "data-size": state.size,
          "data-separator": state.separator ? "true" : undefined,
          "data-state": state.open ? "open" : "closed",
          hidden: state.open ? undefined : "",
        };
      },
    }),
    title: slot({
      attrs: (_state, { id }) => ({
        id: `${id}-title`,
        "data-fluent": "drawer-title",
      }),
      bind: (_el, { store }) => {
        store.set({ titleMounted: true });
        return () => {
          store.set({ titleMounted: false });
        };
      },
    }),
    description: slot({
      attrs: (_state, { id }) => ({
        id: `${id}-description`,
        "data-fluent": "drawer-description",
      }),
      bind: (_el, { store }) => {
        store.set({ descriptionMounted: true });
        return () => {
          store.set({ descriptionMounted: false });
        };
      },
    }),
    close: slot({
      role: "button",
      focus: "native",
      attrs: () => ({
        type: "button",
        "data-fluent": "drawer-close",
      }),
      press: ({ api }, event) => {
        api.close(event);
      },
    }),
  }),
  agent: {
    actions: ["open", "close", "toggle"],
  },
});

export type InlineDrawerPrimitive = typeof inlineDrawer;
