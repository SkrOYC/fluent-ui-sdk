import {
  Button as UpstreamFluentButton,
  ToggleButton as UpstreamFluentToggleButton,
  FluentProvider,
  webLightTheme,
} from "@fluentui/react-components"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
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

describe("@fluent-ui-sdk/react", () => {
  it("matches upstream Fluent UI v9 Button semantics and exposes agent controls", async () => {
    const agent = createAgent()
    const onSave = vi.fn<(...args: unknown[]) => void>()

    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamFluentButton appearance="primary">
            Upstream save
          </UpstreamFluentButton>
          <UpstreamFluentToggleButton appearance="subtle">
            Upstream mute
          </UpstreamFluentToggleButton>
        </FluentProvider>
        <Button
          appearance="primary"
          size="large"
          shape="circular"
          onClick={onSave}
        >
          Save document
        </Button>
        <ToggleButton appearance="subtle" size="small">
          Mute audio
        </ToggleButton>
        <MessageBar intent="error" aria-label="Sync error">
          <MessageBarBody>
            <MessageBarTitle>Sync failed</MessageBarTitle>
            Retry in a moment.
          </MessageBarBody>
          <MessageBarActions>
            <MessageBarDismiss aria-label="Dismiss error">×</MessageBarDismiss>
          </MessageBarActions>
        </MessageBar>
      </div>
    )

    const upstreamBtn = screen.getByRole("button", { name: "Upstream save" })
    const sdkBtn = screen.getByRole("button", { name: "Save document" })
    expect(sdkBtn.tagName).toBe(upstreamBtn.tagName)
    expect(sdkBtn.getAttribute("data-appearance")).toBe("primary")
    expect(sdkBtn.getAttribute("data-size")).toBe("large")
    expect(sdkBtn.getAttribute("data-shape")).toBe("circular")

    const upstreamToggle = screen.getByRole("button", { name: "Upstream mute" })
    const sdkToggle = screen.getByRole("button", { name: "Mute audio" })
    expect(sdkToggle.tagName).toBe(upstreamToggle.tagName)
    expect(sdkToggle.getAttribute("aria-pressed")).toBe("false")
    expect(sdkToggle.getAttribute("data-fluent")).toBe("toggle-button")
    expect(sdkToggle.getAttribute("data-appearance")).toBe("subtle")
    expect(sdkToggle.getAttribute("data-size")).toBe("small")

    const user = userEvent.setup()
    await user.click(sdkBtn)
    expect(onSave).toHaveBeenCalledTimes(1)

    await user.click(sdkToggle)
    expect(sdkToggle.getAttribute("aria-pressed")).toBe("true")

    const alert = screen.getByRole("alert")
    expect(alert.getAttribute("data-intent")).toBe("error")

    const snapshot = agent
      .snapshot()
      .filter(
        (entry) =>
          !entry.offPage &&
          entry.component !== "more" &&
          entry.component !== "closed"
      )
    const labels = snapshot.map((entry) => entry.label)
    expect(labels).toContain("Save document")
    expect(labels).toContain("Mute audio")
    expect(labels).toContain("Sync error")

    const toggleResult = await agent.act({
      steps: [{ ref: "Mute audio", action: "toggle" }],
    })
    expect(toggleResult.ok, toggleResult.error?.message).toBe(true)
    expect(sdkToggle.getAttribute("aria-pressed")).toBe("false")

    const dismissResult = await agent.act({
      steps: [{ ref: "Sync error", action: "dismiss" }],
    })
    expect(dismissResult.ok, dismissResult.error?.message).toBe(true)
    expect(alert.hasAttribute("data-dismissed")).toBe(true)
  })
})
