import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import RatingFixture from "../../test/rating/RatingFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/svelte/rating", () => {
  it("renders Fluent rating attributes and updates value via agent", async () => {
    render(RatingFixture);

    const root = screen.getByRole("radiogroup", { name: "Product rating" });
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
