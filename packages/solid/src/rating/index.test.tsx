import { createAgent } from "@ui-sdk/core/agent";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { afterEach, describe, expect, it } from "vitest";
import { Rating, RatingItem } from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;
let container: HTMLDivElement | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  container?.remove();
  container = undefined;
});

describe("@fluent-ui-sdk/solid/rating", () => {
  it("renders Fluent rating attributes and updates value via agent", async () => {
    container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <Rating
          aria-label="Product rating"
          size="large"
          color="marigold"
          defaultValue={2}
          max={5}
        >
          <RatingItem>★</RatingItem>
        </Rating>
      ),
      container,
    );
    flush();

    const root = container.querySelector('[data-fluent="rating"]') as HTMLElement;
    expect(root.getAttribute("data-size")).toBe("large");
    expect(root.getAttribute("data-color")).toBe("marigold");
    expect(root.querySelectorAll('[data-fluent="rating-item"]').length).toBe(5);
    expect(root.querySelectorAll('[data-fluent="rating-item"][data-filled]').length).toBe(2);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Product rating", action: "setValue", args: [4] }],
    });
    flush();
    expect(res.ok).toBe(true);
    expect(root.querySelectorAll('[data-fluent="rating-item"][data-filled]').length).toBe(4);
  });
});
