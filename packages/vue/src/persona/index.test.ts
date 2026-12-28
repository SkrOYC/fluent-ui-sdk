import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/vue"
import { nextTick } from "vue"
import {
  Persona,
  PersonaAvatar,
  PersonaPresence,
  PersonaPrimaryText,
  PersonaSecondaryText,
} from "./index.js"

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true

afterEach(() => {
  cleanup()
})

describe("Fluent Vue Persona", () => {
  it("renders Fluent Persona slots, size, textPosition, and presence attributes", async () => {
    render({
      components: {
        Persona,
        PersonaAvatar,
        PersonaPresence,
        PersonaPrimaryText,
        PersonaSecondaryText,
      },
      template: `
        <Persona name="Ada Lovelace" size="large" textPosition="below" presence="available">
          <PersonaAvatar>AL</PersonaAvatar>
          <PersonaPresence />
          <PersonaPrimaryText>Ada Lovelace</PersonaPrimaryText>
          <PersonaSecondaryText>Engineer</PersonaSecondaryText>
        </Persona>
      `,
    })
    await nextTick()

    const root = screen.getByLabelText("Ada Lovelace")
    expect(root.getAttribute("data-fluent")).toBe("persona")
    expect(root.getAttribute("data-size")).toBe("large")
    expect(root.getAttribute("data-text-position")).toBe("below")
    expect(root.getAttribute("data-presence")).toBe("available")

    const presence = screen.getByRole("img", { name: "Available" })
    expect(presence.getAttribute("data-status")).toBe("available")
    expect(screen.getByText("Engineer").getAttribute("data-fluent")).toBe("persona-secondary-text")
  })
})
