import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import SwatchPickerFixture from "../../test/swatch-picker/SwatchPickerFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent Svelte SwatchPicker", () => {
  it("renders swatch group and selects a swatch on click", async () => {
    render(SwatchPickerFixture, { label: "Theme color", size: "large", shape: "circular" });

    const root = screen.getByRole("group", { name: "Theme color" });
    expect(root.classList.contains("fluent-swatch-picker")).toBe(true);
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-shape")).toBe("circular");

    const redSwatch = screen.getByRole("option", { name: "Red" });
    await fireEvent.click(redSwatch);
    expect(redSwatch.hasAttribute("data-selected")).toBe(true);
  });

  it("supports agent setValue action", async () => {
    render(SwatchPickerFixture, { label: "Accent color" });

    const agent = createAgent();
    await agent.act({
      steps: [{ ref: "Accent color", action: "setValue", args: ["#107c10"] }],
    });

    const greenSwatch = screen.getByRole("option", { name: "Green" });
    expect(greenSwatch.hasAttribute("data-selected")).toBe(true);
  });
});
