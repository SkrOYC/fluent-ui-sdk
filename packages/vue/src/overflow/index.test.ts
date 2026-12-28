import { cleanup, render } from "@testing-library/vue";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { createAgent } from "../agent/index.js";
import {
  Overflow,
  OverflowDivider,
  OverflowItem,
  OverflowMenuTrigger,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(cleanup);

describe("Vue Overflow", () => {
  it("hides overflowing items, shows menu trigger, and responds to agent actions", async () => {
    const Host = defineComponent({
      render() {
        return h(
          Overflow,
          { label: "Actions overflow", defaultOverflowingIds: ["export"] },
          {
            default: () => [
              h(OverflowItem, { value: "copy", priority: 1 }, () => "Copy"),
              h(OverflowItem, { value: "export", priority: 2 }, () => "Export"),
              h(OverflowDivider, { value: "div-1", groupId: "primary" }),
              h(OverflowItem, { value: "save", pinned: true }, () => "Save"),
              h(OverflowMenuTrigger, null, () => "More"),
            ],
          },
        );
      },
    });

    render(Host);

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
