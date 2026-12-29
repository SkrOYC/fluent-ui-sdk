import { createAgent } from "@ui-sdk/core/agent";
import { checkServer, mount } from "@ui-sdk/core/testing";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import { dataGrid, type DataGridSelectionMode, type DataGridSize } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

const MARKUP = `
  <root>
    <header>
      <row header="true">
        <header-cell value="name">Name</header-cell>
        <header-cell value="role">Role</header-cell>
      </row>
    </header>
    <body>
      <row value="r1">
        <cell>Ada Lovelace</cell>
        <cell>Engineer</cell>
      </row>
      <row value="r2">
        <cell>Alan Turing</cell>
        <cell>Researcher</cell>
      </row>
    </body>
  </root>
`;

describe("dataGrid primitive", () => {
  it("exposes ARIA grid roles, cycles column sorting, and toggles row selection", async () => {
    const view = mount(
      dataGrid,
      { sortable: true, selectionMode: "multiselect", size: "small", label: "Team" },
      MARKUP,
    );
    try {
      expect(view.root.getAttribute("role")).toBe("grid");
      expect(view.root.getAttribute("aria-label")).toBe("Team");
      expect(view.root.getAttribute("aria-multiselectable")).toBe("true");
      expect(view.root.getAttribute("data-size")).toBe("small");

      const headers = view.root.querySelectorAll('[role="columnheader"]');
      const nameHeader = asInstance(headers[0], HTMLElement);
      expect(nameHeader.getAttribute("aria-sort")).toBe("none");

      await view.click(nameHeader);
      expect(view.state.sortColumn).toBe("name");
      expect(view.state.sortDirection).toBe("ascending");
      expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");

      await view.click(nameHeader);
      expect(view.state.sortDirection).toBe("descending");
      expect(nameHeader.getAttribute("aria-sort")).toBe("descending");

      const rows = view.root.querySelectorAll('[role="row"]');
      const row1 = asInstance(rows[1], HTMLElement);
      const row2 = asInstance(rows[2], HTMLElement);
      await view.click(row1);
      expect(view.state.selectedRows).toEqual(["r1"]);
      expect(row1.getAttribute("aria-selected")).toBe("true");

      await view.click(row2);
      expect(view.state.selectedRows).toEqual(["r1", "r2"]);

      view.api.clearSelection();
      expect(view.state.selectedRows).toEqual([]);
      expect(row1.getAttribute("aria-selected")).toBe("false");
    } finally {
      view.unmount();
    }
  });

  it("supports @ui-sdk/core/agent actions", async () => {
    const view = mount(
      dataGrid,
      { sortable: true, selectionMode: "multiselect", label: "Team directory" },
      MARKUP,
    );
    try {
      const agent = createAgent();
      const sortRes = await agent.act({
        steps: [{ ref: "Team directory", action: "sortBy", args: ["role"] }],
      });
      expect(sortRes.ok, sortRes.error?.message).toBe(true);
      expect(view.state.sortColumn).toBe("role");
      expect(view.state.sortDirection).toBe("ascending");

      const selectRes = await agent.act({
        steps: [
          { ref: "Team directory", action: "selectRow", args: ["r1"] },
          { ref: "Team directory", action: "toggleRow", args: ["r2"] },
        ],
      });
      expect(selectRes.ok, selectRes.error?.message).toBe(true);
      expect(view.state.selectedRows).toEqual(["r1", "r2"]);

      const deselectRes = await agent.act({
        steps: [{ ref: "Team directory", action: "deselectRow", args: ["r1"] }],
      });
      expect(deselectRes.ok, deselectRes.error?.message).toBe(true);
      expect(view.state.selectedRows).toEqual(["r2"]);

      const clearRes = await agent.act({
        steps: [{ ref: "Team directory", action: "clearSelection" }],
      });
      expect(clearRes.ok, clearRes.error?.message).toBe(true);
      expect(view.state.selectedRows).toEqual([]);
    } finally {
      view.unmount();
    }
  });

  it("enforces single selection mode invariant", () => {
    const view = mount(dataGrid, { selectionMode: "single" }, MARKUP);
    try {
      view.api.selectRow("r1");
      expect(view.state.selectedRows).toEqual(["r1"]);
      view.api.selectRow("r2");
      expect(view.state.selectedRows).toEqual(["r2"]);
      view.api.toggleRow("r2");
      expect(view.state.selectedRows).toEqual([]);
    } finally {
      view.unmount();
    }
  });

  it("renders cleanly on the server", () => {
    checkServer(dataGrid, { sortable: true, selectionMode: "multiselect" }, MARKUP);
  });

  it("maintains selection invariants across arbitrary action sequences", async () => {
    const modes: DataGridSelectionMode[] = ["none", "single", "multiselect"];
    const sizes: DataGridSize[] = ["extra-small", "small", "medium"];

    await fc.assert(
      fc.property(
        fc.constantFrom(...modes),
        fc.constantFrom(...sizes),
        fc.array(
          fc.oneof(
            fc.record({ type: fc.constant("toggle" as const), row: fc.constantFrom("r1", "r2") }),
            fc.record({ type: fc.constant("sort" as const), col: fc.constantFrom("name", "role") }),
            fc.record({ type: fc.constant("clear" as const) }),
          ),
          { maxLength: 12 },
        ),
        (selectionMode, size, actions) => {
          const view = mount(dataGrid, { selectionMode, size, sortable: true }, MARKUP);
          try {
            for (const action of actions) {
              if (action.type === "toggle") {
                view.api.toggleRow(action.row);
              } else if (action.type === "sort") {
                view.api.sortBy(action.col);
              } else {
                view.api.clearSelection();
              }

              const maxSelected = selectionMode === "none" ? 0 : selectionMode === "single" ? 1 : 2;
              expect(view.state.selectedRows.length).toBeLessThanOrEqual(maxSelected);
              expect(new Set(view.state.selectedRows).size).toBe(view.state.selectedRows.length);
            }
          } finally {
            view.unmount();
          }
        },
      ),
    );
  });

  it("dedupes and clamps initial selectedRows and guards sortable=false and atomic sort cancellation", () => {
    const clamped = mount(
      dataGrid,
      { selectionMode: "single", defaultSelectedRows: ["r1", "r1", "r2"] },
      MARKUP,
    );
    try {
      expect(clamped.state.selectedRows).toEqual(["r1"]);
      expect(clamped.api.sortBy("name")).toBe(false);
      expect(clamped.state.sortColumn).toBe("");
    } finally {
      clamped.unmount();
    }

    const cancelled = mount(
      dataGrid,
      {
        sortable: true,
        onSortColumnChange: (_col, details) => {
          details.cancel();
        },
      },
      MARKUP,
    );
    try {
      expect(cancelled.api.sortBy("name")).toBe(false);
      expect(cancelled.state.sortColumn).toBe("");
      expect(cancelled.state.sortDirection).toBe("none");
    } finally {
      cancelled.unmount();
    }
  });
});
