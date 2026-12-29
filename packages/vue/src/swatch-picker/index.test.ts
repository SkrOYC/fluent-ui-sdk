import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/vue";
import { defineComponent, h } from "vue";
import { createAgent } from "@ui-sdk/core/agent";
import {
  ColorSwatch,
  SwatchPicker,
  SwatchPickerGroup,
  SwatchPickerInput,
  SwatchPickerPreview,
} from "./index.js";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent Vue SwatchPicker", () => {
  it("renders swatch group and selects a swatch on click", async () => {
    const TestHost = defineComponent({
      render() {
        return h(
          SwatchPicker,
          {
            "aria-label": "Theme color",
            defaultValue: "#0f6cbd",
            size: "large",
            shape: "circular",
          },
          {
            default: () => [
              h(SwatchPickerPreview),
              h(SwatchPickerGroup, null, {
                default: () => [
                  h(ColorSwatch, { value: "#0f6cbd", "aria-label": "Blue" }),
                  h(ColorSwatch, { value: "#c50f1f", "aria-label": "Red" }),
                ],
              }),
              h(SwatchPickerInput, { "aria-label": "Hex value" }),
            ],
          },
        );
      },
    });

    render(TestHost);

    const root = screen.getByRole("group", { name: "Theme color" });
    expect(root.classList.contains("fluent-swatch-picker")).toBe(true);
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-shape")).toBe("circular");

    const redSwatch = screen.getByRole("option", { name: "Red" });
    await fireEvent.click(redSwatch);
    expect(redSwatch.hasAttribute("data-selected")).toBe(true);
  });

  it("supports agent setValue action", async () => {
    const TestHost = defineComponent({
      render() {
        return h(
          SwatchPicker,
          { "aria-label": "Accent color", defaultValue: "#0f6cbd" },
          {
            default: () =>
              h(SwatchPickerGroup, null, {
                default: () => [
                  h(ColorSwatch, { value: "#0f6cbd", "aria-label": "Blue" }),
                  h(ColorSwatch, { value: "#107c10", "aria-label": "Green" }),
                ],
              }),
          },
        );
      },
    });

    render(TestHost);

    const agent = createAgent();
    await agent.act({
      steps: [{ ref: "Accent color", action: "setValue", args: ["#107c10"] }],
    });

    const greenSwatch = screen.getByRole("option", { name: "Green" });
    expect(greenSwatch.hasAttribute("data-selected")).toBe(true);
  });
});
