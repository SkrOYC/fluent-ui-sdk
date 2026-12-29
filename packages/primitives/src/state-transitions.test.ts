import { mount } from "@ui-sdk/core/testing";
import { describe, expect, it } from "vitest";
import { dataGrid } from "./data-grid/index.js";
import { messageBar } from "./message-bar/index.js";
import { overflow } from "./overflow/index.js";

globalThis.__UI_SDK_STRICT__ = true;

describe("Formal state-transition tables for stateful custom primitives", () => {
  it("messageBar satisfies every (dismissed, action) -> nextDismissed edge", () => {
    const markup = `
      <root aria-label="Notice">
        <body><title>Status</title>Ready</body>
        <actions><dismiss aria-label="Dismiss">×</dismiss></actions>
      </root>
    `;

    const transitions: ReadonlyArray<{
      initial: boolean;
      action: "dismiss" | "restore";
      expected: boolean;
    }> = [
      { initial: false, action: "dismiss", expected: true },
      { initial: false, action: "restore", expected: false },
      { initial: true, action: "dismiss", expected: true },
      { initial: true, action: "restore", expected: false },
    ];

    for (const edge of transitions) {
      const view = mount(messageBar, { intent: "info", defaultDismissed: edge.initial }, markup);
      try {
        expect(view.state.dismissed).toBe(edge.initial);
        if (edge.action === "dismiss") {
          view.api.dismiss();
        } else {
          view.api.restore();
        }
        expect(view.state.dismissed).toBe(edge.expected);
        expect(view.root.hasAttribute("data-dismissed")).toBe(edge.expected);
      } finally {
        view.unmount();
      }
    }
  });

  it("overflow satisfies deterministic hide, show, pinned-visibility, and reset transitions", () => {
    const markup = `
      <root>
        <item value="a">A</item>
        <item value="b">B</item>
        <item value="pinned" pinned="true">Pinned</item>
        <menu-trigger>More</menu-trigger>
      </root>
    `;

    const view = mount(overflow, { label: "Actions" }, markup);
    try {
      const steps: ReadonlyArray<{
        op: () => void;
        expected: string[];
        hasOverflow: boolean;
      }> = [
        { op: () => view.api.hideItem("a"), expected: ["a"], hasOverflow: true },
        { op: () => view.api.hideItem("a"), expected: ["a"], hasOverflow: true },
        { op: () => view.api.hideItem("pinned"), expected: ["a", "pinned"], hasOverflow: true },
        { op: () => view.api.hideItem("b"), expected: ["a", "pinned", "b"], hasOverflow: true },
        { op: () => view.api.showItem("a"), expected: ["pinned", "b"], hasOverflow: true },
        { op: () => view.api.showItem("unknown"), expected: ["pinned", "b"], hasOverflow: true },
        { op: () => view.api.reset(), expected: [], hasOverflow: false },
      ];

      for (const step of steps) {
        step.op();
        expect(view.state.overflowingIds).toEqual(step.expected);
        expect(view.root.hasAttribute("data-has-overflow")).toBe(step.hasOverflow);
        // Pinned items must never become hidden or marked data-overflowing even if in overflowingIds
        const pinnedEl = view.root.querySelector('[data-pinned=""]');
        expect(pinnedEl?.hasAttribute("hidden")).toBe(false);
        expect(pinnedEl?.hasAttribute("data-overflowing")).toBe(false);
      }
    } finally {
      view.unmount();
    }
  });

  it("dataGrid satisfies deterministic sort-cycle and single/multi selection transitions", () => {
    const markup = `
      <root>
        <header>
          <row header="true">
            <header-cell value="name">Name</header-cell>
            <header-cell value="role">Role</header-cell>
          </row>
        </header>
        <body>
          <row value="r1"><cell>Ada</cell><cell>Eng</cell></row>
          <row value="r2"><cell>Alan</cell><cell>Res</cell></row>
        </body>
      </root>
    `;

    const multiView = mount(
      dataGrid,
      { sortable: true, selectionMode: "multiselect", label: "Team" },
      markup,
    );
    try {
      // Sort cycle: none -> ascending -> descending -> ascending (switching column resets to ascending)
      multiView.api.sortBy("name");
      expect(multiView.state.sortColumn).toBe("name");
      expect(multiView.state.sortDirection).toBe("ascending");

      multiView.api.sortBy("name");
      expect(multiView.state.sortDirection).toBe("descending");

      multiView.api.sortBy("role");
      expect(multiView.state.sortColumn).toBe("role");
      expect(multiView.state.sortDirection).toBe("ascending");

      // Multiselect toggle transitions
      multiView.api.toggleRow("r1");
      multiView.api.toggleRow("r2");
      expect(multiView.state.selectedRows).toEqual(["r1", "r2"]);
      multiView.api.toggleRow("r1");
      expect(multiView.state.selectedRows).toEqual(["r2"]);
      multiView.api.clearSelection();
      expect(multiView.state.selectedRows).toEqual([]);
    } finally {
      multiView.unmount();
    }

    const singleView = mount(dataGrid, { selectionMode: "single", label: "Single" }, markup);
    try {
      singleView.api.toggleRow("r1");
      expect(singleView.state.selectedRows).toEqual(["r1"]);
      singleView.api.toggleRow("r2");
      expect(singleView.state.selectedRows).toEqual(["r2"]);
    } finally {
      singleView.unmount();
    }
  });
});
