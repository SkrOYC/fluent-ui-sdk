import "@angular/compiler"
import { describe, expect, it } from "vitest"
import { createAgent } from "./agent/index.js"
import { Button } from "./button/index.js"
import {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarDismiss,
  MessageBarTitle,
} from "./message-bar/index.js"
import { ToggleButton } from "./toggle-button/index.js"

describe("@fluent-ui-sdk/angular", () => {
  it("exports Fluent Button, ToggleButton, MessageBar directives, and agent bridge", () => {
    expect(Button).toBeTypeOf("function")
    expect(ToggleButton).toBeTypeOf("function")
    expect(MessageBar).toBeTypeOf("function")
    expect(MessageBarBody).toBeTypeOf("function")
    expect(MessageBarTitle).toBeTypeOf("function")
    expect(MessageBarActions).toBeTypeOf("function")
    expect(MessageBarDismiss).toBeTypeOf("function")
    expect(createAgent).toBeTypeOf("function")
  })
})
