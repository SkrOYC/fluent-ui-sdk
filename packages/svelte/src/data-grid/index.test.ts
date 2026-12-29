import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import DataGridFixture from "../../test/data-grid/DataGridFixture.svelte";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent Svelte DataGrid", () => {
  it("renders ARIA grid roles, sorts on header click, selects rows, and supports agent actions", async () => {
    render(DataGridFixture);

    const grid = screen.getByRole("grid", { name: "Team" });
    expect(grid.getAttribute("data-fluent")).toBe("data-grid");
    expect(grid.getAttribute("data-size")).toBe("small");
    expect(grid.getAttribute("aria-multiselectable")).toBe("true");

    const nameHeader = screen.getByRole("columnheader", { name: "Name" });
    expect(nameHeader.getAttribute("aria-sort")).toBe("none");
    await fireEvent.click(nameHeader);
    expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");

    const rows = screen.getAllByRole("row");
    const row1 = asInstance(rows[1], HTMLElement);
    await fireEvent.click(row1);
    expect(row1.getAttribute("aria-selected")).toBe("true");

    const agent = createAgent();
    const res = await agent.act({
      steps: [{ ref: "Team", action: "sortBy", args: ["role"] }],
    });
    expect(res.ok).toBe(true);

    const roleHeader = screen.getByRole("columnheader", { name: "Role" });
    expect(roleHeader.getAttribute("aria-sort")).toBe("ascending");
  });
});
