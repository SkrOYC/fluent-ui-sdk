import { describe, expect, it } from "vitest"
import { getImplementedComponents, parityManifest } from "./index.js"

describe("@fluent-ui-sdk/parity-spec", () => {
  it("tracks all 6 ui-sdk frameworks with unique component ids", () => {
    expect(parityManifest.frameworks).toEqual([
      "react",
      "svelte",
      "vue",
      "solid",
      "web",
      "angular",
    ])
    const ids = parityManifest.components.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("includes both golden vertical slices as implemented", () => {
    const implemented = getImplementedComponents().map((c) => c.id)
    expect(implemented).toContain("button")
    expect(implemented).toContain("message-bar")
  })
})
