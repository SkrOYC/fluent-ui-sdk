import { messageBar } from "@fluent-ui-sdk/primitives/message-bar";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(messageBar, {
  root: "div",
  body: "div",
  title: "span",
  actions: "div",
  dismiss: "button",
});

export const MessageBar: Component = parts.Root;
export const MessageBarBody: Component = parts.Body;
export const MessageBarTitle: Component = parts.Title;
export const MessageBarActions: Component = parts.Actions;
export const MessageBarDismiss: Component = parts.Dismiss;

export type {
  MessageBarChangeReason,
  MessageBarIntent,
  MessageBarLayout,
  MessageBarOptions,
  MessageBarPoliteness,
  MessageBarShape,
} from "@fluent-ui-sdk/primitives/message-bar";
