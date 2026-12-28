import "@angular/compiler"
import { describe, expect, it } from "vitest"
import { Switch, SwitchThumb } from "./index.js"

describe("@fluent-ui-sdk/angular Switch", () => {
  it("exports Fluent Switch directives", () => {
    expect(Switch).toBeTypeOf("function")
    expect(SwitchThumb).toBeTypeOf("function")
  })
})
