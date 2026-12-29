import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render, screen } from "@testing-library/vue";
import { defineComponent, h } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/vue/slider", () => {
  it("renders Fluent slider attributes and updates value via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Slider,
            { size: "small", defaultValue: 25, min: 0, max: 100, step: 5, onValueChange },
            () => [
              h(SliderControl, null, () =>
                h(SliderTrack, null, () => [
                  h(SliderIndicator),
                  h(SliderThumb, { "aria-label": "Volume" }),
                ]),
              ),
              h(SliderValue),
            ],
          );
      },
    });

    render(Host);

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
