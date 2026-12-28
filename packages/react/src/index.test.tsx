import {
  Button as UpstreamFluentButton,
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

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

afterEach(cleanup)

describe("@fluent-ui-sdk/react", () => {
  it("matches upstream Fluent UI v9 Button semantics and exposes agent controls", async () => {
    const agent = createAgent()
    const onSave = vi.fn()

    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamFluentButton appearance="primary">
            Upstream save
          </UpstreamFluentButton>
        </FluentProvider>
        <Button
          appearance="primary"
          size="large"
          shape="circular"
          onClick={onSave}
        >
          Save document
        </Button>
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

    const user = userEvent.setup()
    await user.click(sdkBtn)
    expect(onSave).toHaveBeenCalledTimes(1)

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
    expect(labels).toContain("Sync error")

    const dismissResult = await agent.act({
      steps: [{ ref: "Sync error", action: "dismiss" }],
    })
    expect(dismissResult.ok, dismissResult.error?.message).toBe(true)
    expect(alert.hasAttribute("data-dismissed")).toBe(true)
  })
})
