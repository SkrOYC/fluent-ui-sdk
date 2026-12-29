import { afterEach, describe, expect, it } from "vitest";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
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

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
});

describe("Fluent Solid DataGrid", () => {
  it("renders ARIA grid roles, sorts on header click, selects rows, and supports agent actions", async () => {
    const root = document.createElement("div");
    document.body.appendChild(root);

    dispose = render(
      () => (
        <DataGrid label="Team" sortable selectionMode="multiselect" size="small">
          <DataGridHeader>
            <DataGridRow header>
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
      ),
      root,
    );
    flush();

    const grid = asInstance(root.querySelector('[role="grid"]'), HTMLElement);
    expect(grid.getAttribute("data-fluent")).toBe("data-grid");
    expect(grid.getAttribute("data-size")).toBe("small");
    expect(grid.getAttribute("aria-multiselectable")).toBe("true");

    const headers = root.querySelectorAll('[role="columnheader"]');
    const nameHeader = asInstance(headers[0], HTMLElement);
    expect(nameHeader.getAttribute("aria-sort")).toBe("none");
    nameHeader.click();
    flush();
    expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");

    const rows = root.querySelectorAll('[role="row"]');
    const row1 = asInstance(rows[1], HTMLElement);
    row1.click();
    flush();
    expect(row1.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Team", action: "sortBy", args: ["role"] }],
    });
    expect(res.ok).toBe(true);
    flush();

    const roleHeader = asInstance(headers[1], HTMLElement);
    expect(roleHeader.getAttribute("aria-sort")).toBe("ascending");
  });
});
