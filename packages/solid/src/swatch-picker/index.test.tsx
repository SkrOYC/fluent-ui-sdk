import { afterEach, describe, expect, it } from "vitest";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { createAgent } from "@ui-sdk/core/agent";
import {
  ColorSwatch,
  SwatchPicker,
  SwatchPickerGroup,
  SwatchPickerInput,
  SwatchPickerPreview,
} from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
});

describe("Fluent Solid SwatchPicker", () => {
  it("renders swatch group and selects a swatch on click", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
        <SwatchPicker aria-label="Theme color" defaultValue="#0f6cbd" size="large" shape="circular">
          <SwatchPickerPreview />
          <SwatchPickerGroup>
            <ColorSwatch value="#0f6cbd" aria-label="Blue" />
            <ColorSwatch value="#c50f1f" aria-label="Red" />
          </SwatchPickerGroup>
          <SwatchPickerInput aria-label="Hex value" />
        </SwatchPicker>
      ),
      container,
    );
    flush();

    const root = asInstance(container.querySelector('[role="group"]'), HTMLElement);
    expect(root.classList.contains("fluent-swatch-picker")).toBe(true);
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-shape")).toBe("circular");

    const redSwatch = asInstance(
      container.querySelector('button[aria-label="Red"]'),
      HTMLButtonElement,
    );
    redSwatch.click();
    flush();
    expect(redSwatch.hasAttribute("data-selected")).toBe(true);
  });

  it("supports agent setValue action", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
        <SwatchPicker aria-label="Accent color" defaultValue="#0f6cbd">
          <SwatchPickerGroup>
            <ColorSwatch value="#0f6cbd" aria-label="Blue" />
            <ColorSwatch value="#107c10" aria-label="Green" />
          </SwatchPickerGroup>
        </SwatchPicker>
      ),
      container,
    );
    flush();

    const agent = createAgent();
    await agent.act({
      steps: [{ ref: "Accent color", action: "setValue", args: ["#107c10"] }],
    });
    flush();

    const greenSwatch = asInstance(
      container.querySelector('button[aria-label="Green"]'),
      HTMLButtonElement,
    );
    expect(greenSwatch.hasAttribute("data-selected")).toBe(true);
  });
});
