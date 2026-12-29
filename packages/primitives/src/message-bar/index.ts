import { createChange, definePrimitive, type ChangeDetails } from "@ui-sdk/core";

export type MessageBarIntent = "info" | "warning" | "error" | "success";
export type MessageBarLayout = "singleline" | "multiline" | "auto";
export type MessageBarShape = "rounded" | "square";
export type MessageBarPoliteness = "assertive" | "polite";
export type MessageBarChangeReason = "dismiss" | "restore";

export interface MessageBarOptions {
  intent?: MessageBarIntent | undefined;
  layout?: MessageBarLayout | undefined;
  shape?: MessageBarShape | undefined;
  politeness?: MessageBarPoliteness | undefined;
  dismissed?: boolean | undefined;
  defaultDismissed?: boolean | undefined;
  onDismissedChange?: (dismissed: boolean, details: ChangeDetails<MessageBarChangeReason>) => void;
}

function resolvePoliteness(
  intent: MessageBarIntent,
  politeness?: MessageBarPoliteness,
): MessageBarPoliteness {
  if (politeness) {
    return politeness;
  }
  return intent === "error" || intent === "warning" ? "assertive" : "polite";
}

export const messageBar = definePrimitive({
  name: "message-bar",
  options: {
    intent: "string",
    layout: "string",
    shape: "string",
    politeness: "string",
    dismissed: "boolean",
    defaultDismissed: "boolean",
    onDismissedChange: "callback",
  },
  controlled: ["dismissed"],
  state: (options: MessageBarOptions) => {
    const intent: MessageBarIntent = options.intent ?? "info";
    const layout: MessageBarLayout = options.layout ?? "singleline";
    const shape: MessageBarShape = options.shape ?? "rounded";
    return {
      intent,
      layout,
      shape,
      politenessOverride: options.politeness,
      politeness: resolvePoliteness(intent, options.politeness),
      dismissed: options.dismissed ?? options.defaultDismissed ?? false,
    };
  },
  sync: (options) => {
    const next: Partial<{
      intent: MessageBarIntent;
      layout: MessageBarLayout;
      shape: MessageBarShape;
      politenessOverride: MessageBarPoliteness | undefined;
      politeness: MessageBarPoliteness;
      dismissed: boolean;
    }> = {};
    if (options.intent !== undefined) {
      next.intent = options.intent;
    }
    if (options.politeness !== undefined) {
      next.politenessOverride = options.politeness;
      next.politeness = options.politeness;
    } else if ("politeness" in options) {
      next.politenessOverride = undefined;
      next.politeness = resolvePoliteness(options.intent ?? "info");
    } else if (options.intent !== undefined) {
      next.politeness = resolvePoliteness(options.intent);
    }
    if (options.layout !== undefined) {
      next.layout = options.layout;
    }
    if (options.shape !== undefined) {
      next.shape = options.shape;
    }
    if (options.dismissed !== undefined) {
      next.dismissed = options.dismissed;
    }
    return next;
  },
  api: (context) => {
    const change = createChange(context);
    return {
      dismiss: (event?: Event) => {
        if (context.store.get().dismissed) {
          return false;
        }
        return change("dismissed", true, { reason: "dismiss", event });
      },
      restore: (event?: Event) => {
        if (!context.store.get().dismissed) {
          return false;
        }
        return change("dismissed", false, { reason: "restore", event });
      },
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => {
        const effectivePoliteness = state.politenessOverride ?? state.politeness;
        return {
          role: effectivePoliteness === "assertive" ? "alert" : "status",
          "aria-live": effectivePoliteness,
          "data-fluent": "message-bar",
          "data-intent": state.intent,
          "data-layout": state.layout,
          "data-shape": state.shape,
          "data-dismissed": state.dismissed ? "" : undefined,
          hidden: state.dismissed ? "" : undefined,
        };
      },
    }),
    body: slot({
      attrs: () => ({}),
    }),
    title: slot({
      attrs: () => ({}),
    }),
    actions: slot({
      attrs: () => ({}),
    }),
    dismiss: slot({
      role: "button",
      focus: "native",
      attrs: (state) => ({
        type: "button",
        "aria-disabled": state.dismissed ? "true" : undefined,
      }),
      press: ({ api }, event) => {
        api.dismiss(event);
      },
    }),
  }),
  agent: {
    actions: ["dismiss", "restore"],
  },
});
