import {
  FluentProvider,
  Overflow as UpstreamOverflow,
  OverflowItem as UpstreamOverflowItem,
  webLightTheme,
} from "@fluentui/react-components";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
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
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

afterEach(cleanup);

describe("React Overflow", () => {
  it("renders Fluent Overflow items, hides overflowing items, preserves pinned items, and supports agent actions", async () => {
    render(
      <div>
        <FluentProvider theme={webLightTheme}>
          <UpstreamOverflow>
            <div>
              <UpstreamOverflowItem id="up-1">
                <button type="button">Upstream 1</button>
              </UpstreamOverflowItem>
            </div>
          </UpstreamOverflow>
        </FluentProvider>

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
      </div>,
    );

    const root = must(document.querySelector<HTMLElement>(
      '[data-fluent="overflow"]',
    ));
    expect(root.getAttribute("data-overflow-axis")).toBe("horizontal");
    expect(root.getAttribute("data-overflow-count")).toBe("1");
    expect(root.hasAttribute("data-has-overflow")).toBe(true);

    const items = root.querySelectorAll<HTMLElement>(
      '[data-fluent="overflow-item"]',
    );
    expect(items[0]?.hasAttribute("hidden")).toBe(false);
    expect(items[1]?.hasAttribute("hidden")).toBe(true);
    expect(items[2]?.hasAttribute("hidden")).toBe(false);

    const trigger = must(root.querySelector<HTMLElement>(
      '[data-fluent="overflow-menu-trigger"]',
    ));
    expect(trigger.hasAttribute("hidden")).toBe(false);
    expect(trigger.getAttribute("data-overflow-count")).toBe("1");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Actions overflow", action: "reset" }],
    });
    expect(res.ok, res.error?.message).toBe(true);
    expect(items[1]?.hasAttribute("hidden")).toBe(false);
    expect(trigger.hasAttribute("hidden")).toBe(true);
  });
});
