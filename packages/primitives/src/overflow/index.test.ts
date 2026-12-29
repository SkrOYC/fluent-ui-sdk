import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { afterEach, describe, expect, it } from "vitest";
import {
  computeOverflowingIds,
  overflow,
  type OverflowAxis,
  type OverflowDirection,
} from "./index.js";
import { must } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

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

const makeItem = (id: string, width: number, priority: number, pinned = false) => {
  const el = document.createElement("button");
  el.setAttribute("data-fluent", "overflow-item");
  el.setAttribute("data-value", id);
  el.setAttribute("data-priority", String(priority));
  if (pinned) el.setAttribute("data-pinned", "");
  Object.defineProperty(el, "offsetWidth", { value: width, configurable: true });
  return el;
};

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
      const items = root.querySelectorAll<HTMLElement>('[data-fluent="overflow-item"]');
      const itemB = must(items[1]);
      const itemPinned = must(items[2]);
      const divider = must(root.querySelector<HTMLElement>('[data-fluent="overflow-divider"]'));
      const trigger = must(
        root.querySelector<HTMLElement>('[data-fluent="overflow-menu-trigger"]'),
      );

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
      const itemB = must(root.querySelectorAll<HTMLElement>('[data-fluent="overflow-item"]')[1]);
      const trigger = must(
        root.querySelector<HTMLElement>('[data-fluent="overflow-menu-trigger"]'),
      );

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

  it("preserves deduplicated overflow invariants across arbitrary action sequences", async () => {
    const axes: OverflowAxis[] = ["horizontal", "vertical"];
    const directions: OverflowDirection[] = ["end", "start"];
    const ids = ["copy", "export"] as const;

    await fc.assert(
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
          const view = mount(overflow, { overflowAxis, overflowDirection }, MARKUP);
          try {
            const root = view.root;
            const trigger = must(
              root.querySelector<HTMLElement>('[data-fluent="overflow-menu-trigger"]'),
            );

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
              expect(root.getAttribute("data-overflow-count")).toBe(String(model.size));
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

  it("computes overflowing ids without double-counting divider gaps, respects padding, and ignores nested overflow items", () => {
    const root = document.createElement("div");
    root.setAttribute("data-fluent", "overflow");
    Object.defineProperty(root, "clientWidth", { value: 180, configurable: true });

    const divider = document.createElement("div");
    divider.setAttribute("data-fluent", "overflow-divider");
    Object.defineProperty(divider, "offsetWidth", { value: 4, configurable: true });

    const nestedRoot = document.createElement("div");
    nestedRoot.setAttribute("data-fluent", "overflow");
    nestedRoot.appendChild(makeItem("nested-item", 200, 0));

    const trigger = document.createElement("button");
    trigger.setAttribute("data-fluent", "overflow-menu-trigger");
    Object.defineProperty(trigger, "offsetWidth", { value: 32, configurable: true });

    root.append(
      makeItem("a", 60, 1),
      divider,
      makeItem("b", 60, 2),
      makeItem("pinned", 50, 0, true),
      nestedRoot,
      trigger,
    );
    document.body.appendChild(root);

    const cache = new Map<string, number>();
    const result = computeOverflowingIds(
      root,
      {
        overflowAxis: "horizontal",
        overflowDirection: "end",
        minimumVisible: 1,
        padding: 10,
        overflowingIds: [],
        label: "Test",
      },
      cache,
    );

    expect(result).toEqual(["a"]);
    expect(cache.has("nested-item")).toBe(false);
  });

  it("returns no overflow when total size fits inside container minus padding", () => {
    const root = document.createElement("div");
    root.setAttribute("data-fluent", "overflow");
    Object.defineProperty(root, "clientWidth", { value: 200, configurable: true });

    const el = document.createElement("button");
    el.setAttribute("data-fluent", "overflow-item");
    el.setAttribute("data-value", "only");
    Object.defineProperty(el, "offsetWidth", { value: 180, configurable: true });
    root.appendChild(el);
    document.body.appendChild(root);

    const cache = new Map<string, number>();
    const fits = computeOverflowingIds(
      root,
      {
        overflowAxis: "horizontal",
        overflowDirection: "end",
        minimumVisible: 0,
        padding: 20,
        overflowingIds: [],
        label: "Test",
      },
      cache,
    );
    expect(fits).toEqual([]);

    const overflows = computeOverflowingIds(
      root,
      {
        overflowAxis: "horizontal",
        overflowDirection: "end",
        minimumVisible: 0,
        padding: 30,
        overflowingIds: [],
        label: "Test",
      },
      cache,
    );
    expect(overflows).toEqual(["only"]);
  });

  it("rejects pinned and unknown ids in hideItem without inflating overflow count", () => {
    const view = mount(overflow, { label: "Toolbar" }, MARKUP);
    try {
      expect(view.api.hideItem("save")).toBe(false);
      expect(view.api.hideItem("nonexistent")).toBe(false);
      expect(view.state.overflowingIds).toEqual([]);
      expect(view.root.getAttribute("data-overflow-count")).toBe("0");
    } finally {
      view.unmount();
    }
  });

  it("sanitizes NaN minimumVisible and padding options", () => {
    const view = mount(overflow, { minimumVisible: Number.NaN, padding: Number.NaN }, MARKUP);
    try {
      expect(view.state.minimumVisible).toBe(0);
      expect(view.state.padding).toBe(10);
    } finally {
      view.unmount();
    }
  });
});
