import { afterEach, describe, expect, it } from "vitest"
import { createApp, h, nextTick, type App } from "vue"
import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  BreadcrumbList,
} from "./index.js"

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true

let app: App<Element> | null = null
let container: HTMLDivElement | null = null

afterEach(() => {
  app?.unmount()
  app = null
  container?.remove()
  container = null
})

describe("Vue Breadcrumb", () => {
  it("renders Fluent Breadcrumb with nav landmark, aria-current, and size/focusMode attributes", async () => {
    container = document.createElement("div")
    document.body.appendChild(container)

    app = createApp({
      render() {
        return h(Breadcrumb, { size: "large", focusMode: "arrow", label: "Path" }, () => [
          h(BreadcrumbList, null, () => [
            h(BreadcrumbItem, null, () => [
              h(BreadcrumbButton, { type: "button" }, () => "Home"),
            ]),
            h(BreadcrumbDivider, null, () => "/"),
            h(BreadcrumbItem, null, () => [
              h(BreadcrumbButton, { type: "button", current: true }, () => "Settings"),
            ]),
          ]),
        ])
      },
    })
    app.mount(container)
    await nextTick()

    const nav = must(container.querySelector("nav"))
    const buttons = container.querySelectorAll("button")
    expect(nav.getAttribute("aria-label")).toBe("Path")
    expect(nav.getAttribute("data-size")).toBe("large")
    expect(nav.getAttribute("data-focus-mode")).toBe("arrow")
    expect(buttons[1]?.getAttribute("aria-current")).toBe("page")
    expect(container.querySelector('[data-fluent="breadcrumb-divider"]')?.getAttribute("aria-hidden")).toBe("true")
  })
})
