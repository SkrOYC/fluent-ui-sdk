import { createAgent } from "@ui-sdk/core/agent";
import { afterEach, describe, expect, it } from "vitest";
import { applyFluentCalendar } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("@fluent-ui-sdk/web/calendar", () => {
  it("applies Fluent calendar attributes and selects a date via agent", async () => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <ui-calendar aria-label="Booking date" default-month="2026-10" default-value="2026-10-10"></ui-calendar>
    `;
    document.body.append(wrapper);
    await Promise.resolve();

    const root = asInstance(wrapper.querySelector("ui-calendar"), HTMLElement);
    applyFluentCalendar(root);

    expect(root.getAttribute("data-fluent")).toBe("calendar");
    expect(root.querySelector('[data-value="2026-10-10"][data-selected]')).not.toBeNull();

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Booking date", action: "setValue", args: ["2026-10-15"] }],
    });
    expect(res.ok).toBe(true);
    expect(root.querySelector('[data-value="2026-10-15"][data-selected]')).not.toBeNull();
  });
});
