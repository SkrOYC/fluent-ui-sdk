import { cleanup, render, screen } from "@testing-library/vue"
import { afterEach, describe, expect, it } from "vitest"
import { defineComponent, h } from "vue"
import { createAgent } from "../agent/index.js"
import {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarDismiss,
  MessageBarTitle,
} from "./index.js"

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

afterEach(cleanup)

describe("@fluent-ui-sdk/vue MessageBar", () => {
  it("renders intent semantics and dismisses via agent action", async () => {
    const agent = createAgent()
    const Harness = defineComponent({
      setup() {
        return () =>
          h(MessageBar, { intent: "info", "aria-label": "Sync notice" }, () => [
            h(MessageBarBody, () => [
              h(MessageBarTitle, () => "Synced"),
              "All files up to date.",
            ]),
            h(MessageBarActions, () => [
              h(MessageBarDismiss, { "aria-label": "Dismiss notice" }, () => "×"),
            ]),
          ])
      },
    })
    render(Harness)

    const status = screen.getByRole("status")
    expect(status.getAttribute("data-intent")).toBe("info")

    const result = await agent.act({
      steps: [{ ref: "Sync notice", action: "dismiss" }],
    })
    expect(result.ok, result.error?.message).toBe(true)
    expect(status.hasAttribute("data-dismissed")).toBe(true)
  })
})
