import { cleanup, render, screen } from "@testing-library/vue"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { defineComponent, h } from "vue"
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

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

afterEach(cleanup)

describe("@fluent-ui-sdk/vue", () => {
  it("renders Fluent Button, ToggleButton, and MessageBar with variants, interactions, and agent support", async () => {
    const agent = createAgent()
    const onSave = vi.fn<(...args: unknown[]) => void>()

    const Harness = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(
              Button,
              {
                appearance: "primary",
                size: "large",
                shape: "circular",
                onClick: onSave,
              },
              () => "Save document"
            ),
            h(
              ToggleButton,
              { appearance: "subtle", size: "small" },
              () => "Mute audio"
            ),
            h(
              MessageBar,
              { intent: "info", "aria-label": "Sync notice" },
              () => [
                h(MessageBarBody, () => [
                  h(MessageBarTitle, () => "Synced"),
                  "All files up to date.",
                ]),
                h(MessageBarActions, () => [
                  h(
                    MessageBarDismiss,
                    { "aria-label": "Dismiss notice" },
                    () => "×"
                  ),
                ]),
              ]
            ),
          ])
      },
    })

    render(Harness)

    const button = screen.getByRole("button", { name: "Save document" })
    expect(button.getAttribute("data-fluent")).toBe("button")
    expect(button.getAttribute("data-appearance")).toBe("primary")
    expect(button.getAttribute("data-size")).toBe("large")
    expect(button.getAttribute("data-shape")).toBe("circular")

    const toggle = screen.getByRole("button", { name: "Mute audio" })
    expect(toggle.getAttribute("data-fluent")).toBe("toggle-button")
    expect(toggle.getAttribute("data-appearance")).toBe("subtle")
    expect(toggle.getAttribute("aria-pressed")).toBe("false")

    const user = userEvent.setup()
    await user.click(button)
    expect(onSave).toHaveBeenCalledTimes(1)

    await user.click(toggle)
    expect(toggle.getAttribute("aria-pressed")).toBe("true")

    const toggleResult = await agent.act({
      steps: [{ ref: "Mute audio", action: "toggle" }],
    })
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true)
    expect(toggle.getAttribute("aria-pressed")).toBe("false")

    const status = screen.getByRole("status")
    expect(status.getAttribute("data-intent")).toBe("info")

    const dismissResult = await agent.act({
      steps: [{ ref: "Sync notice", action: "dismiss" }],
    })
    expect(dismissResult.ok, dismissResult.error?.message).toBe(true)
    expect(status.hasAttribute("data-dismissed")).toBe(true)
  })
})
