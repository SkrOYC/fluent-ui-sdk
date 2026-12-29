import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Calendar } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/react/calendar", () => {
  it("renders Fluent calendar attributes and selects a date via agent", async () => {
    const onValueChange = vi.fn<(...args: unknown[]) => void>();
    render(
      <Calendar
        aria-label="Booking date"
        defaultMonth="2026-10"
        defaultValue="2026-10-10"
        onValueChange={onValueChange}
      />,
    );

    const root = asInstance(document.querySelector('[data-fluent="calendar"]'), HTMLElement);
    expect(root).not.toBeNull();
    expect(root.querySelector('[data-value="2026-10-10"][data-selected]')).not.toBeNull();

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Booking date", action: "setValue", args: ["2026-10-15"] }],
    });
    expect(res.ok).toBe(true);
    expect(root.querySelector('[data-value="2026-10-15"][data-selected]')).not.toBeNull();
    expect(onValueChange).toHaveBeenCalled();
  });
});
