"use client"

import { messageBar } from "@fluent-ui-sdk/primitives/message-bar"
import { createParts } from "@ui-sdk/react/primitive"

const {
  Root: MessageBar,
  Body: MessageBarBody,
  Title: MessageBarTitle,
  Actions: MessageBarActions,
  Dismiss: MessageBarDismiss,
} = createParts(messageBar, {
  root: "div",
  body: "div",
  title: "span",
  actions: "div",
  dismiss: "button",
})

export {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarDismiss,
  MessageBarTitle,
}
export type {
  MessageBarChangeReason,
  MessageBarIntent,
  MessageBarLayout,
  MessageBarOptions,
  MessageBarPoliteness,
  MessageBarShape,
} from "@fluent-ui-sdk/primitives/message-bar"
