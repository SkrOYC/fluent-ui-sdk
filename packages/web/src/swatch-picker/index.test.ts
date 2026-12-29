import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { SWATCH_PICKER_CLASSES } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("Fluent Web SwatchPicker", () => {
  it("renders swatch group and selects a swatch on click", async () => {
    document.body.innerHTML = `
      <ui-color-picker
        class="${SWATCH_PICKER_CLASSES.root}"
        aria-label="Theme color"
        default-value="#0f6cbd"
        data-size="large"
        data-shape="circular"
      >
        <ui-color-picker-swatch class="${SWATCH_PICKER_CLASSES.preview}"></ui-color-picker-swatch>
        <ui-color-picker-swatches class="${SWATCH_PICKER_CLASSES.group}">
          <ui-color-picker-swatch-item class="${SWATCH_PICKER_CLASSES.swatch}" value="#0f6cbd">
            <button type="button" aria-label="Blue"></button>
          </ui-color-picker-swatch-item>
          <ui-color-picker-swatch-item class="${SWATCH_PICKER_CLASSES.swatch}" value="#c50f1f">
            <button type="button" aria-label="Red"></button>
          </ui-color-picker-swatch-item>
        </ui-color-picker-swatches>
        <ui-color-picker-input class="${SWATCH_PICKER_CLASSES.input}">
          <input type="text" aria-label="Hex value" />
        </ui-color-picker-input>
      </ui-color-picker>
    `;
    await Promise.resolve();

    const root = asInstance(document.querySelector("ui-color-picker"), HTMLElement);
    expect(root.classList.contains("fluent-swatch-picker")).toBe(true);
    expect(root.getAttribute("data-size")).toBe("large");

    const redBtn = asInstance(root.querySelector('button[aria-label="Red"]'), HTMLButtonElement);
    redBtn.click();
    await Promise.resolve();
    expect(redBtn.hasAttribute("data-selected")).toBe(true);
  });

  it("supports agent setValue action", async () => {
    document.body.innerHTML = `
      <ui-color-picker class="${SWATCH_PICKER_CLASSES.root}" aria-label="Accent color" default-value="#0f6cbd">
        <ui-color-picker-swatches class="${SWATCH_PICKER_CLASSES.group}">
          <ui-color-picker-swatch-item class="${SWATCH_PICKER_CLASSES.swatch}" value="#0f6cbd">
            <button type="button" aria-label="Blue"></button>
          </ui-color-picker-swatch-item>
          <ui-color-picker-swatch-item class="${SWATCH_PICKER_CLASSES.swatch}" value="#107c10">
            <button type="button" aria-label="Green"></button>
          </ui-color-picker-swatch-item>
        </ui-color-picker-swatches>
      </ui-color-picker>
    `;
    await Promise.resolve();

    const agent = createAgent();
    await agent.act({
      steps: [{ ref: "Accent color", action: "setValue", args: ["#107c10"] }],
    });
    await Promise.resolve();

    const greenBtn = asInstance(
      document.querySelector('button[aria-label="Green"]'),
      HTMLButtonElement,
    );
    expect(greenBtn.hasAttribute("data-selected")).toBe(true);
  });
});
