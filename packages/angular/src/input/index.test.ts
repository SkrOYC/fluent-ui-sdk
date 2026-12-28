import { Component } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { afterEach, describe, expect, it } from "vitest"
import { createAgent } from "../../dist/agent/index.js"
import { Input, InputClear, InputGroup } from "../../dist/input/index.js"

;(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true

afterEach(() => {
  TestBed.resetTestingModule()
})

describe("@fluent-ui-sdk/angular Input", () => {
  it("renders Fluent Input in DOM with variants, typing, and agent setValue", async () => {
    expect(InputGroup).toBeTypeOf("function")
    expect(InputClear).toBeTypeOf("function")

    @Component({
      standalone: true,
      imports: [Input],
      template: `
        <input
          fluentInput
          appearance="underline"
          size="large"
          aria-label="Project name"
        />
      `,
    })
    class Host {}

    const fixture = TestBed.createComponent(Host)
    fixture.detectChanges()
    const agent = createAgent()

    const input = fixture.nativeElement.querySelector(
      "input"
    ) as HTMLInputElement
    expect(input.getAttribute("data-fluent")).toBe("input")
    expect(input.getAttribute("data-appearance")).toBe("underline")
    expect(input.getAttribute("data-size")).toBe("large")

    const fillResult = await agent.act({
      steps: [
        { ref: "Project name", action: "setValue", args: ["Fluent Angular"] },
      ],
    })
    fixture.detectChanges()
    expect(fillResult.ok, fillResult.error?.message).toBe(true)
    expect(input.value).toBe("Fluent Angular")
  })
})
