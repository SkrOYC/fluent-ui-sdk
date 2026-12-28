import { checkServer, mount } from "@ui-sdk/core/testing"
import * as fc from "fast-check"
import { describe, expect, it } from "vitest"
import {
  badge,
  type BadgeAppearance,
  type BadgeColor,
  type BadgeIconPosition,
  type BadgeShape,
  type BadgeSize,
} from "./index.js"

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

const MARKUP = `
  <root>
    <icon>*</icon>
    New
  </root>
`

describe("badge primitive", () => {
  it("applies default Fluent Badge attributes and icon slot semantics", () => {
    const view = mount(badge, {}, MARKUP)
    try {
      expect(view.root.getAttribute("data-fluent")).toBe("badge")
      expect(view.root.getAttribute("data-appearance")).toBe("filled")
      expect(view.root.getAttribute("data-color")).toBe("brand")
      expect(view.root.getAttribute("data-shape")).toBe("circular")
      expect(view.root.getAttribute("data-size")).toBe("medium")
      expect(view.root.getAttribute("data-icon-position")).toBe("before")
      expect(view.part("icon")?.getAttribute("aria-hidden")).toBe("true")
    } finally {
      view.unmount()
    }
  })

  it("renders cleanly on the server", () => {
    checkServer(
      badge,
      { appearance: "tint", color: "success", shape: "rounded", size: "large" },
      MARKUP
    )
  })

  it("reflects all variant combinations faithfully into DOM data attributes", () => {
    const appearances: BadgeAppearance[] = ["filled", "ghost", "outline", "tint"]
    const colors: BadgeColor[] = [
      "brand",
      "danger",
      "important",
      "informative",
      "severe",
      "subtle",
      "success",
      "warning",
    ]
    const shapes: BadgeShape[] = ["circular", "rounded", "square"]
    const sizes: BadgeSize[] = [
      "tiny",
      "extra-small",
      "small",
      "medium",
      "large",
      "extra-large",
    ]
    const iconPositions: BadgeIconPosition[] = ["before", "after"]

    fc.assert(
      fc.property(
        fc.constantFrom(...appearances),
        fc.constantFrom(...colors),
        fc.constantFrom(...shapes),
        fc.constantFrom(...sizes),
        fc.constantFrom(...iconPositions),
        (appearance, color, shape, size, iconPosition) => {
          const view = mount(
            badge,
            { appearance, color, shape, size, iconPosition },
            MARKUP
          )
          try {
            expect(view.root.getAttribute("data-appearance")).toBe(appearance)
            expect(view.root.getAttribute("data-color")).toBe(color)
            expect(view.root.getAttribute("data-shape")).toBe(shape)
            expect(view.root.getAttribute("data-size")).toBe(size)
            expect(view.root.getAttribute("data-icon-position")).toBe(iconPosition)
          } finally {
            view.unmount()
          }
        }
      )
    )
  })
})
