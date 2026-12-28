import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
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

describe("Fluent React Persona", () => {
  it("renders Fluent Persona slots, size, textPosition, and presence attributes", () => {
    render(
      <Persona name="Ada Lovelace" size="large" textPosition="below" presence="available">
        <PersonaAvatar>AL</PersonaAvatar>
        <PersonaPresence />
        <PersonaPrimaryText>Ada Lovelace</PersonaPrimaryText>
        <PersonaSecondaryText>Engineer</PersonaSecondaryText>
      </Persona>,
    )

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
