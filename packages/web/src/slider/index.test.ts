import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentSlider } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/web/slider", () => {
  it("applies Fluent slider attributes and updates value via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-slider default-value="25" min="0" max="100" step="5">
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            <ui-slider-thumb aria-label="Volume"></ui-slider-thumb>
          </ui-slider-track>
        </ui-slider-control>
        <ui-slider-value></ui-slider-value>
      </ui-slider>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const root = asInstance(wrapper.querySelector("ui-slider"), HTMLElement);
    applyFluentSlider(root, { size: "small" });

    expect(root.getAttribute("data-fluent")).toBe("slider");
    expect(root.getAttribute("data-size")).toBe("small");
    expect(root.querySelector('[data-fluent="slider-track"]')).not.toBeNull();
    expect(root.querySelector('[data-fluent="slider-thumb"]')).not.toBeNull();

    const input = asInstance(root.querySelector('input[type="range"]'), HTMLInputElement);
    expect(input).not.toBeNull();
    expect(input.value).toBe("25");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Volume", action: "setValue", args: [60] }],
    });
    expect(res.ok).toBe(true);
    expect(input.value).toBe("60");
  });
});
