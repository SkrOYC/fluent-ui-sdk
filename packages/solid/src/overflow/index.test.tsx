import { createAgent } from "@ui-sdk/core/agent";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import {
  Overflow,
  OverflowDivider,
  OverflowItem,
  OverflowMenuTrigger,
} from "./index.jsx";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

let container: HTMLDivElement | null = null;
let dispose: (() => void) | null = null;

afterEach(() => {
  dispose?.();
  dispose = null;
  container?.remove();
  container = null;
});

describe("Solid Overflow", () => {
  it("hides overflowing items, shows menu trigger, and responds to agent actions", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
        <Overflow label="Actions overflow" defaultOverflowingIds={["export"]}>
          <OverflowItem value="copy" priority={1}>
            Copy
          </OverflowItem>
          <OverflowItem value="export" priority={2}>
            Export
          </OverflowItem>
          <OverflowDivider value="div-1" groupId="primary" />
          <OverflowItem value="save" pinned>
            Save
          </OverflowItem>
          <OverflowMenuTrigger>More</OverflowMenuTrigger>
        </Overflow>
      ),
      container,
    );
    flush();

    const root = must(container.querySelector<HTMLElement>(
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
    flush();
    expect(items[1]?.hasAttribute("hidden")).toBe(false);
    expect(trigger.hasAttribute("hidden")).toBe(true);
  });
});
