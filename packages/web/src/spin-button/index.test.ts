import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentSpinButton } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/web/spin-button", () => {
  it("applies Fluent spin-button attributes and updates value via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-number-input default-value="10" min="0" max="100" step="2">
        <ui-number-input-group>
          <ui-number-input-control><input aria-label="Quantity" /></ui-number-input-control>
          <ui-number-input-increment><button type="button">+</button></ui-number-input-increment>
          <ui-number-input-decrement><button type="button">-</button></ui-number-input-decrement>
        </ui-number-input-group>
      </ui-number-input>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const root = asInstance(wrapper.querySelector("ui-number-input"), HTMLElement);
    applyFluentSpinButton(root, { appearance: "filled-darker", size: "small" });

    expect(root.getAttribute("data-fluent")).toBe("spin-button");
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("small");

    const input = asInstance(root.querySelector("input"), HTMLInputElement);
    expect(input.value).toBe("10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [
        { ref: "Quantity", action: "increment" },
        { ref: "Quantity", action: "setValue", args: [24] },
      ],
    });
    expect(res.ok).toBe(true);
    expect(input.value).toBe("24");
  });
});
