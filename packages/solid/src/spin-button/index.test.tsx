import { createAgent } from "@ui-sdk/core/agent";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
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

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/solid/spin-button", () => {
  it("renders Fluent spin-button attributes and updates value via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    const container = document.createElement("div");
    document.body.append(container);

    dispose = render(
      () => (
        <SpinButton
          appearance="filled-darker"
          size="small"
          defaultValue={10}
          min={0}
          max={100}
          step={2}
          onValueChange={onValueChange}
        >
          <SpinButtonGroup>
            <SpinButtonInput aria-label="Quantity" />
            <SpinButtonIncrement>+</SpinButtonIncrement>
            <SpinButtonDecrement>-</SpinButtonDecrement>
          </SpinButtonGroup>
        </SpinButton>
      ),
      container,
    );
    flush();

    const root = container.querySelector('[data-fluent="spin-button"]');
    expect(root?.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root?.getAttribute("data-size")).toBe("small");

    const input = asInstance(
      container.querySelector('input[data-fluent="spin-button-input"]'),
      HTMLInputElement,
    );
    expect(input.value).toBe("10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [
        { ref: "Quantity", action: "increment" },
        { ref: "Quantity", action: "setValue", args: [24] },
      ],
    });
    flush();
    expect(res.ok).toBe(true);
    expect(input.value).toBe("24");
    expect(onValueChange).toHaveBeenCalled();
  });
});
