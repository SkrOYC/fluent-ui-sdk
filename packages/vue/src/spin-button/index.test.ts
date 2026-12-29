import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render, screen } from "@testing-library/vue";
import { defineComponent, h } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  SpinButton,
  SpinButtonDecrement,
  SpinButtonGroup,
  SpinButtonIncrement,
  SpinButtonInput,
} from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/vue/spin-button", () => {
  it("renders Fluent spin-button attributes and updates value via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            SpinButton,
            {
              appearance: "filled-darker",
              size: "small",
              defaultValue: 10,
              min: 0,
              max: 100,
              step: 2,
              onValueChange,
            },
            () =>
              h(SpinButtonGroup, null, () => [
                h(SpinButtonInput, { "aria-label": "Quantity" }),
                h(SpinButtonIncrement, null, () => "+"),
                h(SpinButtonDecrement, null, () => "-"),
              ]),
          );
      },
    });

    render(Host);

    const root = document.querySelector('[data-fluent="spin-button"]');
    expect(root?.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root?.getAttribute("data-size")).toBe("small");

    const input = asInstance(screen.getByRole("textbox", { name: "Quantity" }), HTMLInputElement);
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
    expect(onValueChange).toHaveBeenCalled();
  });
});
