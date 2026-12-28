import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { createAgent } from "@ui-sdk/core/agent";
import TreeFixture from "../../test/tree/TreeFixture.svelte";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent Svelte Tree", () => {
  it("renders tree items, expands branches on click, and applies Fluent attributes", async () => {
    render(TreeFixture, { label: "Workspace files", size: "small", appearance: "subtle-alpha" });

    const tree = screen.getByRole("tree", { name: "Workspace files" });
    expect(tree.classList.contains("fluent-tree")).toBe(true);
    expect(tree.getAttribute("data-size")).toBe("small");
    expect(tree.getAttribute("data-appearance")).toBe("subtle-alpha");

    const srcItem = screen.getByRole("treeitem", { name: "src" });
    expect(srcItem.getAttribute("aria-expanded")).toBe("false");
    await fireEvent.click(srcItem);
    expect(srcItem.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("treeitem", { name: "index.ts" })).toBeTruthy();
  });

  it("supports agent expand and setValue actions", async () => {
    render(TreeFixture, { label: "Project tree" });

    const agent = createAgent();
    await agent.act({
      steps: [
        { ref: "Project tree", action: "expand", args: ["src"] },
        { ref: "Project tree", action: "setValue", args: ["src/index.ts"] },
      ],
    });

    const item = screen.getByRole("treeitem", { name: "index.ts" });
    expect(item.getAttribute("aria-selected")).toBe("true");
  });
});
