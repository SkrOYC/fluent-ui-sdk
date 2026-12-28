import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import TimePickerFixture from "../../test/time-picker/TimePickerFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

function readSegmentValues(root: HTMLElement): string[] {
  return Array.from(root.querySelectorAll("input:not([type='hidden'])")).map(
    (el) => (el as HTMLInputElement).value,
  );
}

describe("@fluent-ui-sdk/svelte/time-picker", () => {
  it("renders Fluent time-picker attributes and updates time via agent", async () => {
    render(TimePickerFixture);

    const root = document.querySelector('[data-fluent="time-picker"]') as HTMLElement;
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");
    expect(readSegmentValues(root)).toContain("30");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Meeting time", action: "setValue", args: ["14:45"] }],
    });
    expect(res.ok).toBe(true);
    expect(readSegmentValues(root)).toContain("45");
  });
});
