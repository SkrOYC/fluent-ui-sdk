import { createAgent } from "@ui-sdk/core/agent";
import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import DatePickerFixture from "../../test/date-picker/DatePickerFixture.svelte";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("@fluent-ui-sdk/svelte/date-picker", () => {
  it("renders Fluent date-picker attributes and updates date via agent", async () => {
    render(DatePickerFixture);

    const root = asInstance(document.querySelector('[data-fluent="date-picker"]'), HTMLElement);
    expect(root.getAttribute("data-appearance")).toBe("filled-darker");
    expect(root.getAttribute("data-size")).toBe("large");

    const input = asInstance(root.querySelector("input:not([type='hidden'])"), HTMLInputElement);
    expect(input).not.toBeNull();
    const initialValue = input.value;
    expect(initialValue).toContain("10");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Start date", action: "setValue", args: ["2026-10-20"] }],
    });
    expect(res.ok).toBe(true);
    expect(input.value).not.toBe(initialValue);
    expect(input.value).toContain("20");
  });
});
