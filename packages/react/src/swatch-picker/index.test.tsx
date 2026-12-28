import { describe, expect, it, afterEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import {
  ColorSwatch,
  SwatchPicker,
  SwatchPickerGroup,
  SwatchPickerInput,
  SwatchPickerPreview,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent React SwatchPicker", () => {
  it("renders swatch group and selects a swatch on click", () => {
    render(
      <SwatchPicker aria-label="Theme color" defaultValue="#0f6cbd" size="large" shape="circular">
        <SwatchPickerPreview />
        <SwatchPickerGroup>
          <ColorSwatch value="#0f6cbd" aria-label="Blue" />
          <ColorSwatch value="#c50f1f" aria-label="Red" />
          <ColorSwatch value="#107c10" aria-label="Green" />
        </SwatchPickerGroup>
        <SwatchPickerInput aria-label="Hex value" />
      </SwatchPicker>,
    );

    const root = screen.getByRole("group", { name: "Theme color" });
    expect(root.classList.contains("fluent-swatch-picker")).toBe(true);
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-shape")).toBe("circular");

    const redSwatch = screen.getByRole("option", { name: "Red" });
    fireEvent.click(redSwatch);
    expect(redSwatch.hasAttribute("data-selected")).toBe(true);
  });

  it("supports agent setValue action", async () => {
    render(
      <SwatchPicker aria-label="Accent color" defaultValue="#0f6cbd">
        <SwatchPickerGroup>
          <ColorSwatch value="#0f6cbd" aria-label="Blue" />
          <ColorSwatch value="#107c10" aria-label="Green" />
        </SwatchPickerGroup>
      </SwatchPicker>,
    );

    const agent = createAgent();
    await agent.act({
      steps: [{ ref: "Accent color", action: "setValue", args: ["#107c10"] }],
    });

    const greenSwatch = screen.getByRole("option", { name: "Green" });
    expect(greenSwatch.hasAttribute("data-selected")).toBe(true);
  });
});
