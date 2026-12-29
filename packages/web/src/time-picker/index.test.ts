import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentTimePicker } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

function readSegmentValues(root: HTMLElement): string[] {
  return Array.from(root.querySelectorAll("input:not([type='hidden'])")).map(
    (el) => asInstance(el, HTMLInputElement).value,
  );
}

describe("@fluent-ui-sdk/web/time-picker", () => {
  it("applies Fluent time-picker attributes and updates time via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-time-input aria-label="Meeting time" name="meeting" default-value="09:30"></ui-time-input>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const root = asInstance(wrapper.querySelector("ui-time-input"), HTMLElement);
    applyFluentTimePicker(root, { appearance: "filled-darker", size: "large" });

    expect(root.getAttribute("data-fluent")).toBe("time-picker");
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
