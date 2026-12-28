import { afterEach, describe, expect, it } from "vitest"
import "./index.js"

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true

let container: HTMLDivElement | null = null

afterEach(() => {
  container?.remove()
  container = null
})

describe("Web Components Breadcrumb", () => {
  it("registers fluent-breadcrumb elements and applies ARIA and Fluent attributes", async () => {
    container = document.createElement("div")
    container.innerHTML = `
      <fluent-breadcrumb size="large" focus-mode="arrow" label="Path">
        <fluent-breadcrumb-list>
          <fluent-breadcrumb-item>
            <fluent-breadcrumb-button>Home</fluent-breadcrumb-button>
          </fluent-breadcrumb-item>
          <fluent-breadcrumb-divider>/</fluent-breadcrumb-divider>
          <fluent-breadcrumb-item>
            <fluent-breadcrumb-button current>Settings</fluent-breadcrumb-button>
          </fluent-breadcrumb-item>
        </fluent-breadcrumb-list>
      </fluent-breadcrumb>
    `
    document.body.appendChild(container)
    await Promise.resolve()

    const root = must(container.querySelector("fluent-breadcrumb"))
    const buttons = container.querySelectorAll("fluent-breadcrumb-button")
    const divider = must(container.querySelector("fluent-breadcrumb-divider"))

    expect(root.getAttribute("aria-label")).toBe("Path")
    expect(root.getAttribute("data-size")).toBe("large")
    expect(root.getAttribute("data-focus-mode")).toBe("arrow")
    expect(buttons[1]?.getAttribute("aria-current")).toBe("page")
    expect(divider.getAttribute("aria-hidden")).toBe("true")
  })
})
