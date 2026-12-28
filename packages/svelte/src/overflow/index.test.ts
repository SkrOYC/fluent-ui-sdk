import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "../agent/index.js";
import OverflowFixture from "../../test/overflow/OverflowFixture.svelte";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("Svelte Overflow", () => {
  it("hides overflowing items, shows menu trigger, and responds to agent actions", async () => {
    render(OverflowFixture);

    const root = must(document.querySelector<HTMLElement>(
      '[data-fluent="overflow"]',
    ));
    expect(root.getAttribute("data-overflow-count")).toBe("1");

    const items = root.querySelectorAll<HTMLElement>(
      '[data-fluent="overflow-item"]',
    );
    expect(items[1]?.hasAttribute("hidden")).toBe(true);

    const trigger = must(root.querySelector<HTMLElement>(
      '[data-fluent="overflow-menu-trigger"]',
    ));
    expect(trigger.hasAttribute("hidden")).toBe(false);

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Actions overflow", action: "reset" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(items[1]?.hasAttribute("hidden")).toBe(false);
    expect(trigger.hasAttribute("hidden")).toBe(true);
  });
});
