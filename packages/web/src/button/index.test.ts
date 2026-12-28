import { within } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { createAgent } from "../agent/index.js"
import { applyFluentButton } from "./index.js"

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

let container: HTMLDivElement | undefined

afterEach(() => {
  container?.remove()
  container = undefined
})

describe("@fluent-ui-sdk/web Button", () => {
  it("registers ui-button with Fluent attributes and agent press", async () => {
    await customElements.whenDefined("ui-button")
    const agent = createAgent()
    const onSave = vi.fn<(...args: unknown[]) => void>()
    container = document.createElement("div")
    container.innerHTML = `<ui-button><button>Save document</button></ui-button>`
    document.body.append(container)
    await Promise.resolve()

    const uiBtn = must(container.querySelector("ui-button"))
    const nativeBtn = must(uiBtn.querySelector("button"))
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

    const result = await agent.act({
      steps: [{ ref: "Save document", action: "press" }],
    })
    expect(result.ok, result.error?.message).toBe(true)
    expect(onSave).toHaveBeenCalledTimes(2)
  })
})
