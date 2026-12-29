import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("Fluent Web DataGrid", () => {
  it("registers fluent-data-grid elements, sorts on click, selects rows, and supports agent actions", async () => {
    document.body.innerHTML = `
      <fluent-data-grid label="Team" sortable selection-mode="multiselect" size="small">
        <fluent-data-grid-header>
          <fluent-data-grid-row header>
            <fluent-data-grid-header-cell value="name">Name</fluent-data-grid-header-cell>
            <fluent-data-grid-header-cell value="role">Role</fluent-data-grid-header-cell>
          </fluent-data-grid-row>
        </fluent-data-grid-header>
        <fluent-data-grid-body>
          <fluent-data-grid-row value="r1">
            <fluent-data-grid-cell>Ada Lovelace</fluent-data-grid-cell>
            <fluent-data-grid-cell>Engineer</fluent-data-grid-cell>
          </fluent-data-grid-row>
          <fluent-data-grid-row value="r2">
            <fluent-data-grid-cell>Alan Turing</fluent-data-grid-cell>
            <fluent-data-grid-cell>Researcher</fluent-data-grid-cell>
          </fluent-data-grid-row>
        </fluent-data-grid-body>
      </fluent-data-grid>
    `;
    await Promise.resolve();

    const grid = asInstance(document.querySelector("fluent-data-grid"), HTMLElement);
    expect(grid.getAttribute("role")).toBe("grid");
    expect(grid.getAttribute("data-fluent")).toBe("data-grid");
    expect(grid.getAttribute("data-size")).toBe("small");
    expect(grid.getAttribute("aria-multiselectable")).toBe("true");

    const headers = document.querySelectorAll("fluent-data-grid-header-cell");
    const nameHeader = asInstance(headers[0], HTMLElement);
    expect(nameHeader.getAttribute("aria-sort")).toBe("none");
    nameHeader.click();
    await Promise.resolve();
    expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");

    const rows = document.querySelectorAll("fluent-data-grid-row");
    const row1 = asInstance(rows[1], HTMLElement);
    row1.click();
    await Promise.resolve();
    expect(row1.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Team", action: "sortBy", args: ["role"] }],
    });
    expect(res.ok).toBe(true);
    await Promise.resolve();

    const roleHeader = asInstance(headers[1], HTMLElement);
    expect(roleHeader.getAttribute("aria-sort")).toBe("ascending");
  });
});
