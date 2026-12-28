import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { afterEach, describe, expect, it } from "vitest";
import {
  overflow,
  type OverflowAxis,
  type OverflowDirection,
} from "./index.js";

function must<T>(value: T | null | undefined, label = "value"): T {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root>
    <item value="copy" priority="1">Copy</item>
    <item value="export" priority="2">Export</item>
    <divider value="div-1" groupId="g1"></divider>
    <item value="save" pinned="true">Save</item>
    <menu-trigger>More</menu-trigger>
  </root>
`;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("overflow primitive", () => {
  it("tracks overflowing items, respects pinned items, toggles menu-trigger visibility, and resets cleanly", () => {
    const view = mount(
      overflow,
      {
        label: "Toolbar overflow",
        overflowAxis: "horizontal",
        overflowDirection: "end",
      },
      MARKUP,
    );

    try {
      const root = view.root;
      const items = root.querySelectorAll<HTMLElement>(
        '[data-fluent="overflow-item"]',
      );
      const itemB = must(items[1]);
      const itemPinned = must(items[2]);
      const divider = must(root.querySelector<HTMLElement>(
        '[data-fluent="overflow-divider"]',
      ));
      const trigger = must(root.querySelector<HTMLElement>(
        '[data-fluent="overflow-menu-trigger"]',
      ));

      expect(root.getAttribute("data-fluent")).toBe("overflow");
      expect(root.getAttribute("data-overflow-count")).toBe("0");
      expect(root.hasAttribute("data-has-overflow")).toBe(false);
      expect(trigger.hasAttribute("hidden")).toBe(true);
      expect(divider.getAttribute("role")).toBe("separator");
      expect(divider.getAttribute("aria-orientation")).toBe("vertical");

      view.api.hideItem("export");
      expect(root.getAttribute("data-overflow-count")).toBe("1");
      expect(root.hasAttribute("data-has-overflow")).toBe(true);
      expect(itemB.hasAttribute("hidden")).toBe(true);
      expect(itemB.hasAttribute("data-overflowing")).toBe(true);
      expect(trigger.hasAttribute("hidden")).toBe(false);
      expect(trigger.getAttribute("data-overflow-count")).toBe("1");

      // Pinned item remains visible even if its id is passed to hideItem
      view.api.hideItem("save");
      expect(itemPinned.hasAttribute("hidden")).toBe(false);
      expect(itemPinned.hasAttribute("data-pinned")).toBe(true);

      view.api.showItem("export");
      expect(itemB.hasAttribute("hidden")).toBe(false);

      view.api.reset();
      expect(root.getAttribute("data-overflow-count")).toBe("0");
      expect(trigger.hasAttribute("hidden")).toBe(true);
    } finally {
      view.unmount();
    }
  });

  it("supports @ui-sdk/core/agent actions", async () => {
    const view = mount(overflow, { label: "Command bar" }, MARKUP);

    try {
      const root = view.root;
      const itemB = must(root.querySelectorAll<HTMLElement>(
        '[data-fluent="overflow-item"]',
      )[1]);
      const trigger = must(root.querySelector<HTMLElement>(
        '[data-fluent="overflow-menu-trigger"]',
      ));

      const agent = createAgent();
      const res = await agent.act({
        steps: [{ ref: "Command bar", action: "hideItem", args: ["export"] }],
      });
      expect(res.ok, res.error?.message).toBe(true);
      expect(itemB.hasAttribute("hidden")).toBe(true);
      expect(trigger.hasAttribute("hidden")).toBe(false);

      const resetRes = await agent.act({
        steps: [{ ref: "Command bar", action: "reset" }],
      });
      expect(resetRes.ok, resetRes.error?.message).toBe(true);
      expect(itemB.hasAttribute("hidden")).toBe(false);
      expect(trigger.hasAttribute("hidden")).toBe(true);
    } finally {
      view.unmount();
    }
  });

  it("renders cleanly on the server", () => {
    checkServer(
      overflow,
      {
        overflowAxis: "vertical",
        overflowDirection: "start",
        defaultOverflowingIds: ["export"],
      },
      MARKUP,
    );
  });

  it("preserves deduplicated overflow invariants across arbitrary action sequences", () => {
    const axes: OverflowAxis[] = ["horizontal", "vertical"];
    const directions: OverflowDirection[] = ["end", "start"];
    const ids = ["copy", "export", "c", "d"] as const;

    fc.assert(
      fc.property(
        fc.constantFrom(...axes),
        fc.constantFrom(...directions),
        fc.array(
          fc.oneof(
            fc.record({
              op: fc.constant("hide" as const),
              id: fc.constantFrom(...ids),
            }),
            fc.record({
              op: fc.constant("show" as const),
              id: fc.constantFrom(...ids),
            }),
            fc.record({ op: fc.constant("reset" as const) }),
          ),
          { maxLength: 15 },
        ),
        (overflowAxis, overflowDirection, actions) => {
          const view = mount(
            overflow,
            { overflowAxis, overflowDirection },
            MARKUP,
          );
          try {
            const root = view.root;
            const trigger = must(root.querySelector<HTMLElement>(
              '[data-fluent="overflow-menu-trigger"]',
            ));

            const model = new Set<string>();
            for (const action of actions) {
              if (action.op === "hide") {
                view.api.hideItem(action.id);
                model.add(action.id);
              } else if (action.op === "show") {
                view.api.showItem(action.id);
                model.delete(action.id);
              } else {
                view.api.reset();
                model.clear();
              }

              const actual = view.state.overflowingIds;
              expect(new Set(actual).size).toBe(actual.length);
              expect(actual.length).toBe(model.size);
              expect(root.getAttribute("data-overflow-count")).toBe(
                String(model.size),
              );
              expect(trigger.hasAttribute("hidden")).toBe(model.size === 0);
            }
          } finally {
            view.unmount();
          }
        },
      ),
      { numRuns: 30 },
    );
  });
});
