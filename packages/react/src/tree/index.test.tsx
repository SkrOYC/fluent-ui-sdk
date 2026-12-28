import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from "./index.js";

(globalThis as Record<string, unknown>).__UI_SDK_STRICT__ = true;

afterEach(() => {
  cleanup();
});

describe("Fluent React Tree", () => {
  it("renders tree items, expands branches on click, and applies Fluent attributes", () => {
    render(
      <Tree aria-label="Workspace files" size="small" appearance="subtle-alpha">
        <TreeItem value="src">
          <TreeItemIndicator />
          <TreeItemLabel>src</TreeItemLabel>
          <TreeGroup>
            <TreeItem value="src/index.ts">
              <TreeItemLabel>index.ts</TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="readme">
          <TreeItemLabel>README.md</TreeItemLabel>
        </TreeItem>
      </Tree>,
    );

    const tree = screen.getByRole("tree", { name: "Workspace files" });
    expect(tree.classList.contains("fluent-tree")).toBe(true);
    expect(tree.getAttribute("data-size")).toBe("small");
    expect(tree.getAttribute("data-appearance")).toBe("subtle-alpha");

    const srcItem = screen.getByRole("treeitem", { name: "src" });
    expect(srcItem.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(srcItem);
    expect(srcItem.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("treeitem", { name: "index.ts" })).toBeTruthy();
  });

  it("supports agent expand and setValue actions", async () => {
    render(
      <Tree aria-label="Project tree">
        <TreeItem value="docs">
          <TreeItemIndicator />
          <TreeItemLabel>docs</TreeItemLabel>
          <TreeGroup>
            <TreeItem value="docs/guide.md">
              <TreeItemLabel>guide.md</TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
      </Tree>,
    );

    const agent = createAgent();
    await agent.act({
      steps: [
        { ref: "Project tree", action: "expand", args: ["docs"] },
        { ref: "Project tree", action: "setValue", args: ["docs/guide.md"] },
      ],
    });

    const guide = screen.getByRole("treeitem", { name: "guide.md" });
    expect(guide.getAttribute("aria-selected")).toBe("true");
  });
});
