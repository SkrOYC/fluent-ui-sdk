import { within } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { createAgent } from "./agent/index.js"
import { applyFluentButton } from "./button/index.js"
import "./message-bar/index.js"

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

let container: HTMLDivElement | undefined

afterEach(() => {
  container?.remove()
  container = undefined
})

describe("@fluent-ui-sdk/web", () => {
  it("registers ui-button and fluent-message-bar custom elements with agent support", async () => {
    await customElements.whenDefined("ui-button")
    await customElements.whenDefined("fluent-message-bar")

    const agent = createAgent()
    const onSave = vi.fn()
    container = document.createElement("div")
    container.innerHTML = `
      <ui-button>
        <button>Save document</button>
      </ui-button>
      <fluent-message-bar intent="warning" aria-label="Quota warning">
        <fluent-message-bar-body>
          <fluent-message-bar-title>Quota low</fluent-message-bar-title>
          Upgrade storage soon.
        </fluent-message-bar-body>
        <fluent-message-bar-actions>
          <fluent-message-bar-dismiss>
            <button aria-label="Dismiss quota">×</button>
          </fluent-message-bar-dismiss>
        </fluent-message-bar-actions>
      </fluent-message-bar>
    `
    document.body.append(container)

    const uiBtn = container.querySelector("ui-button")!
    const nativeBtn = uiBtn.querySelector("button")!
    applyFluentButton(nativeBtn, {
      appearance: "primary",
      size: "large",
      shape: "circular",
    })
    uiBtn.addEventListener("action", onSave)

    const screen = within(container)
    const button = screen.getByRole("button", { name: "Save document" })
    expect(button.getAttribute("data-fluent")).toBe("button")
    expect(button.getAttribute("data-appearance")).toBe("primary")

    const user = userEvent.setup()
    await user.click(button)
    expect(onSave).toHaveBeenCalledTimes(1)

    const alert = screen.getByRole("alert")
    expect(alert.getAttribute("data-intent")).toBe("warning")

    const dismissResult = await agent.act({
      steps: [{ ref: "Quota warning", action: "dismiss" }],
    })
    expect(dismissResult.ok, dismissResult.error?.message).toBe(true)
    expect(alert.hasAttribute("data-dismissed")).toBe(true)
  })
})
