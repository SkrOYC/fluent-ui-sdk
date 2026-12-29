import { afterEach, describe, expect, it } from "vitest";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { createAgent } from "@ui-sdk/core/agent";
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
});

describe("Fluent Solid Tree", () => {
  it("renders tree items, expands branches on click, and applies Fluent attributes", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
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
        </Tree>
      ),
      container,
    );
    flush();

    const tree = asInstance(container.querySelector('[role="tree"]'), HTMLElement);
    expect(tree.classList.contains("fluent-tree")).toBe(true);
    expect(tree.getAttribute("data-size")).toBe("small");
    expect(tree.getAttribute("data-appearance")).toBe("subtle-alpha");

    const srcItem = asInstance(container.querySelector('[role="treeitem"]'), HTMLElement);
    expect(srcItem.getAttribute("aria-expanded")).toBe("false");
    srcItem.click();
    flush();
    expect(srcItem.getAttribute("aria-expanded")).toBe("true");
  });

  it("supports agent expand and setValue actions", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    dispose = render(
      () => (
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
        </Tree>
      ),
      container,
    );
    flush();

    const agent = createAgent();
    await agent.act({
      steps: [
        { ref: "Project tree", action: "expand", args: ["docs"] },
        { ref: "Project tree", action: "setValue", args: ["docs/guide.md"] },
      ],
    });
    flush();

    const guide = asInstance(
      container.querySelector('[role="treeitem"][data-level="2"]'),
      HTMLElement,
    );
    expect(guide.getAttribute("aria-selected")).toBe("true");
  });
});
