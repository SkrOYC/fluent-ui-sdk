import { messageBar } from "@fluent-ui-sdk/primitives/message-bar";
import { createParts, wrappedButton } from "@ui-sdk/web";

const parts = createParts(messageBar, {
  root: "fluent-message-bar",
  body: "fluent-message-bar-body",
  title: "fluent-message-bar-title",
  actions: "fluent-message-bar-actions",
  dismiss: {
    tag: "fluent-message-bar-dismiss",
    target: wrappedButton,
    display: "contents",
  },
});

export const MessageBar = parts.Root;
export const MessageBarBody = parts.Body;
export const MessageBarTitle = parts.Title;
export const MessageBarActions = parts.Actions;
export const MessageBarDismiss = parts.Dismiss;

export type {
  MessageBarChangeReason,
  MessageBarIntent,
  MessageBarLayout,
  MessageBarOptions,
  MessageBarPoliteness,
  MessageBarShape,
} from "@fluent-ui-sdk/primitives/message-bar";
