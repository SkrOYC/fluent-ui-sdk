import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentRating } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/web/rating", () => {
  it("applies Fluent rating attributes and updates value via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-rating aria-label="Product rating" default-value="2" max="5">
        <template>★</template>
      </ui-rating>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const root = asInstance(wrapper.querySelector("ui-rating"), HTMLElement);
    applyFluentRating(root, { size: "large", color: "marigold" });

    expect(root.getAttribute("data-fluent")).toBe("rating");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-color")).toBe("marigold");
    expect(root.querySelectorAll('[data-fluent="rating-item"]').length).toBe(5);
    expect(root.querySelectorAll('[data-fluent="rating-item"][data-filled]').length).toBe(2);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Product rating", action: "setValue", args: [4] }],
    });
    expect(res.ok).toBe(true);
    expect(root.querySelectorAll('[data-fluent="rating-item"][data-filled]').length).toBe(4);
  });
});
