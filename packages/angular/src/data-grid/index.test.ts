import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
} from "../../dist/data-grid/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow],
  template: `
    <div fluentDataGrid label="Team" sortable selectionMode="multiselect" size="small">
      <div fluentDataGridHeader>
        <div fluentDataGridRow header>
          <div fluentDataGridHeaderCell value="name">Name</div>
          <div fluentDataGridHeaderCell value="role">Role</div>
        </div>
      </div>
      <div fluentDataGridBody>
        <div fluentDataGridRow value="r1">
          <div fluentDataGridCell>Ada Lovelace</div>
          <div fluentDataGridCell>Engineer</div>
        </div>
        <div fluentDataGridRow value="r2">
          <div fluentDataGridCell>Alan Turing</div>
          <div fluentDataGridCell>Researcher</div>
        </div>
      </div>
    </div>
  `,
})
class DataGridHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Fluent Angular DataGrid", () => {
  it("renders ARIA grid roles, sorts on header click, selects rows, and supports agent actions", async () => {
    const fixture = TestBed.createComponent(DataGridHost);
    fixture.detectChanges();

    const root = asInstance(fixture.nativeElement, HTMLElement);
    const grid = asInstance(root.querySelector('[role="grid"]'), HTMLElement);
    expect(grid.getAttribute("data-fluent")).toBe("data-grid");
    expect(grid.getAttribute("data-size")).toBe("small");
    expect(grid.getAttribute("aria-multiselectable")).toBe("true");

    const headers = root.querySelectorAll('[role="columnheader"]');
    const nameHeader = asInstance(headers[0], HTMLElement);
    expect(nameHeader.getAttribute("aria-sort")).toBe("none");
    nameHeader.click();
    fixture.detectChanges();
    expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");

    const rows = root.querySelectorAll('[role="row"]');
    const row1 = asInstance(rows[1], HTMLElement);
    row1.click();
    fixture.detectChanges();
    expect(row1.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Team", action: "sortBy", args: ["role"] }],
    });
    expect(res.ok).toBe(true);
    fixture.detectChanges();

    const roleHeader = asInstance(headers[1], HTMLElement);
    expect(roleHeader.getAttribute("aria-sort")).toBe("ascending");
  });
});
