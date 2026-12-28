import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Rating, RatingItem } from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/react/rating", () => {
  it("renders Fluent rating attributes and updates value via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    render(
      <Rating
        aria-label="Product rating"
        size="large"
        color="marigold"
        defaultValue={2}
        max={5}
        onValueChange={onValueChange}
      >
        <RatingItem>★</RatingItem>
      </Rating>,
    );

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
    expect(onValueChange).toHaveBeenCalled();
  });
});
