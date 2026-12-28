import "@angular/compiler"
import { describe, expect, it } from "vitest"
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "./index.js"

describe("@fluent-ui-sdk/angular Checkbox", () => {
  it("exports Fluent Checkbox directives", () => {
    expect(Checkbox).toBeTypeOf("function")
    expect(CheckboxIndicator).toBeTypeOf("function")
    expect(CheckboxGroup).toBeTypeOf("function")
  })
})
