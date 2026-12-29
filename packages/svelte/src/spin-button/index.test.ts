import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import SpinButtonFixture from "../../test/spin-button/SpinButtonFixture.svelte";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/svelte/spin-button", () => {
  it("renders Fluent spin-button attributes and updates value via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    render(SpinButtonFixture, {
      props: { appearance: "filled-darker", size: "small", defaultValue: 10, onValueChange },
    });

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
