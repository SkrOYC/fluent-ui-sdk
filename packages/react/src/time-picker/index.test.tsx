import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TimePicker } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/react/time-picker", () => {
  it("renders Fluent time-picker attributes and updates time via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    render(
      <TimePicker
        aria-label="Meeting time"
        appearance="filled-darker"
        size="large"
        name="meeting"
        defaultValue="09:30"
        onValueChange={onValueChange}
      />,
    );

    const root = asInstance(document.querySelector('[data-fluent="time-picker"]'), HTMLElement);
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");

    const hidden = asInstance(
      root.querySelector('input[type="hidden"][name="meeting"]'),
      HTMLInputElement,
    );
    expect(hidden.value).toBe("09:30");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Meeting time", action: "setValue", args: ["14:45"] }],
    });
    expect(res.ok).toBe(true);
    expect(hidden.value).toBe("14:45");
    expect(onValueChange).toHaveBeenCalled();
  });
});
