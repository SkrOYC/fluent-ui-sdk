import { checkServer, mount } from "@ui-sdk/core/testing"
import * as fc from "fast-check"
import { describe, expect, it } from "vitest"
import {
  spinner,
  type SpinnerAppearance,
  type SpinnerLabelPosition,
  type SpinnerSize,
} from "./index.js"

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}
globalThis.__UI_SDK_STRICT__ = true

const MARKUP = `
  <root>
    <track></track>
    <label>Loading data</label>
  </root>
`

describe("spinner primitive", () => {
  it("exposes progressbar role and links label via aria-labelledby", () => {
    const view = mount(spinner, {}, MARKUP)
    try {
      expect(view.root.getAttribute("role")).toBe("progressbar")
      expect(view.root.getAttribute("data-fluent")).toBe("spinner")
      expect(view.root.getAttribute("data-appearance")).toBe("primary")
      expect(view.root.getAttribute("data-size")).toBe("medium")
      expect(view.root.getAttribute("data-label-position")).toBe("after")

      const labelEl = view.part("label")
      expect(labelEl?.id).toBeTruthy()
      expect(view.root.getAttribute("aria-labelledby")).toBe(labelEl?.id)
      expect(view.part("track")?.getAttribute("aria-hidden")).toBe("true")
    } finally {
      view.unmount()
    }
  })

  it("renders cleanly on the server", () => {
    checkServer(
      spinner,
      { appearance: "inverted", size: "large", labelPosition: "below" },
      MARKUP
    )
  })

  it("reflects all variant combinations faithfully into DOM data attributes", () => {
    const appearances: SpinnerAppearance[] = ["primary", "inverted"]
    const sizes: SpinnerSize[] = [
      "extra-tiny",
      "tiny",
      "extra-small",
      "small",
      "medium",
      "large",
      "extra-large",
      "huge",
    ]
    const labelPositions: SpinnerLabelPosition[] = [
      "before",
      "after",
      "above",
      "below",
    ]

    fc.assert(
      fc.property(
        fc.constantFrom(...appearances),
        fc.constantFrom(...sizes),
        fc.constantFrom(...labelPositions),
        (appearance, size, labelPosition) => {
          const view = mount(
            spinner,
            { appearance, size, labelPosition },
            MARKUP
          )
          try {
            expect(view.root.getAttribute("role")).toBe("progressbar")
            expect(view.root.getAttribute("data-appearance")).toBe(appearance)
            expect(view.root.getAttribute("data-size")).toBe(size)
            expect(view.root.getAttribute("data-label-position")).toBe(
              labelPosition
            )
          } finally {
            view.unmount()
          }
        }
      )
    )
  })
})
