import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/vue";
import { nextTick } from "vue";
import { createAgent } from "@ui-sdk/core/agent";
import {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
} from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent Vue DataGrid", () => {
  it("renders ARIA grid roles, sorts on header click, selects rows, and supports agent actions", async () => {
    render({
      components: {
        DataGrid,
        DataGridBody,
        DataGridCell,
        DataGridHeader,
        DataGridHeaderCell,
        DataGridRow,
      },
      template: `
        <DataGrid label="Team" :sortable="true" selectionMode="multiselect" size="small">
          <DataGridHeader>
            <DataGridRow :header="true">
              <DataGridHeaderCell value="name">Name</DataGridHeaderCell>
              <DataGridHeaderCell value="role">Role</DataGridHeaderCell>
            </DataGridRow>
          </DataGridHeader>
          <DataGridBody>
            <DataGridRow value="r1">
              <DataGridCell>Ada Lovelace</DataGridCell>
              <DataGridCell>Engineer</DataGridCell>
            </DataGridRow>
            <DataGridRow value="r2">
              <DataGridCell>Alan Turing</DataGridCell>
              <DataGridCell>Researcher</DataGridCell>
            </DataGridRow>
          </DataGridBody>
        </DataGrid>
      `,
    });
    await nextTick();

    const grid = screen.getByRole("grid", { name: "Team" });
    expect(grid.getAttribute("data-fluent")).toBe("data-grid");
    expect(grid.getAttribute("data-size")).toBe("small");
    expect(grid.getAttribute("aria-multiselectable")).toBe("true");

    const nameHeader = screen.getByRole("columnheader", { name: "Name" });
    expect(nameHeader.getAttribute("aria-sort")).toBe("none");
    await fireEvent.click(nameHeader);
    await nextTick();
    expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");

    const rows = screen.getAllByRole("row");
    const row1 = asInstance(rows[1], HTMLElement);
    await fireEvent.click(row1);
    await nextTick();
    expect(row1.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Team", action: "sortBy", args: ["role"] }],
    });
    expect(res.ok).toBe(true);
    await nextTick();

    const roleHeader = screen.getByRole("columnheader", { name: "Role" });
    expect(roleHeader.getAttribute("aria-sort")).toBe("ascending");
  });
});
