import "@angular/compiler"
import { describe, expect, it } from "vitest"
import { Input, InputClear, InputGroup } from "./index.js"

describe("@fluent-ui-sdk/angular Input", () => {
  it("exports Fluent Input directives", () => {
    expect(Input).toBeTypeOf("function")
    expect(InputGroup).toBeTypeOf("function")
    expect(InputClear).toBeTypeOf("function")
  })
})
