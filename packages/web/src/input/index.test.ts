import { within } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it } from "vitest"
import { createAgent } from "../agent/index.js"
import { applyFluentInput } from "./index.js"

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

describe("@fluent-ui-sdk/web Input", () => {
  it("registers ui-input custom element with Fluent styling and agent fill", async () => {
    await customElements.whenDefined("ui-input")

    const agent = createAgent()
    container = document.createElement("div")
    container.innerHTML = `
      <ui-input>
        <input aria-label="Project name" />
      </ui-input>
    `
    document.body.append(container)
    await Promise.resolve()

    const nativeInput = must(container.querySelector("input"))
    applyFluentInput(nativeInput, { appearance: "underline", size: "small" })

    const screen = within(container)
    const input = screen.getByRole("textbox", {
      name: "Project name",
    }) as HTMLInputElement
    expect(input.getAttribute("data-fluent")).toBe("input")
    expect(input.getAttribute("data-appearance")).toBe("underline")
    expect(input.getAttribute("data-size")).toBe("small")

    const user = userEvent.setup()
    await user.type(input, "Web")
    expect(input.value).toBe("Web")

    const fillResult = await agent.act({
      steps: [{ ref: "Project name", action: "setValue", args: ["Fluent Web"] }],
    })
    expect(fillResult.ok, fillResult.error?.message).toBe(true)
    expect(input.value).toBe("Fluent Web")
  })
})
