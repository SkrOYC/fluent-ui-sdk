import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentDatePicker } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/web/date-picker", () => {
  it("applies Fluent date-picker attributes and updates date via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-date-picker aria-label="Start date" name="start" default-value="2026-10-10"></ui-date-picker>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const root = asInstance(wrapper.querySelector("ui-date-picker"), HTMLElement);
    applyFluentDatePicker(root, { appearance: "filled-darker", size: "large" });

    expect(root.getAttribute("data-fluent")).toBe("date-picker");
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
