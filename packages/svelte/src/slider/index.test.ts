import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import SliderFixture from "../../test/slider/SliderFixture.svelte";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/svelte/slider", () => {
  it("renders Fluent slider attributes and updates value via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    render(SliderFixture, { props: { size: "small", defaultValue: 25, onValueChange } });

    const root = document.querySelector('[data-fluent="slider"]');
    expect(root?.getAttribute("data-size")).toBe("small");
    expect(document.querySelector('[data-fluent="slider-track"]')).not.toBeNull();
    expect(document.querySelector('[data-fluent="slider-indicator"]')).not.toBeNull();
    expect(document.querySelector('[data-fluent="slider-thumb"]')).not.toBeNull();

    const input = asInstance(screen.getByRole("slider", { name: "Volume" }), HTMLInputElement);
    expect(input.value).toBe("25");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Volume", action: "setValue", args: [60] }],
    });
    expect(res.ok).toBe(true);
    expect(input.value).toBe("60");
    expect(onValueChange).toHaveBeenCalled();
  });
});
