import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import { TREE_CLASSES } from "./index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("Fluent Web Tree", () => {
  it("renders tree items, expands branches on click, and applies Fluent attributes", async () => {
    document.body.innerHTML = `
      <ui-tree class="${TREE_CLASSES.root}" aria-label="Workspace files" data-size="small" data-appearance="subtle-alpha">
        <ui-tree-item class="${TREE_CLASSES.item}" value="src">
          <ui-tree-item-indicator class="${TREE_CLASSES.indicator}"></ui-tree-item-indicator>
          <ui-tree-item-label class="${TREE_CLASSES.label}">src</ui-tree-item-label>
          <ui-tree-group class="${TREE_CLASSES.group}">
            <ui-tree-item class="${TREE_CLASSES.item}" value="src/index.ts">
              <ui-tree-item-label class="${TREE_CLASSES.label}">index.ts</ui-tree-item-label>
            </ui-tree-item>
          </ui-tree-group>
        </ui-tree-item>
      </ui-tree>
    `;
    await Promise.resolve();

    const tree = asInstance(document.querySelector("ui-tree"), HTMLElement);
    expect(tree.classList.contains("fluent-tree")).toBe(true);
    expect(tree.getAttribute("data-size")).toBe("small");
    expect(tree.getAttribute("data-appearance")).toBe("subtle-alpha");

    const srcItem = asInstance(tree.querySelector('ui-tree-item[value="src"]'), HTMLElement);
    expect(srcItem.getAttribute("aria-expanded")).toBe("false");
    srcItem.click();
    await Promise.resolve();
    expect(srcItem.getAttribute("aria-expanded")).toBe("true");
  });

  it("supports agent expand and setValue actions", async () => {
    document.body.innerHTML = `
      <ui-tree class="${TREE_CLASSES.root}" aria-label="Project tree">
        <ui-tree-item class="${TREE_CLASSES.item}" value="docs">
          <ui-tree-item-indicator class="${TREE_CLASSES.indicator}"></ui-tree-item-indicator>
          <ui-tree-item-label class="${TREE_CLASSES.label}">docs</ui-tree-item-label>
          <ui-tree-group class="${TREE_CLASSES.group}">
            <ui-tree-item class="${TREE_CLASSES.item}" value="docs/guide.md">
              <ui-tree-item-label class="${TREE_CLASSES.label}">guide.md</ui-tree-item-label>
            </ui-tree-item>
          </ui-tree-group>
        </ui-tree-item>
      </ui-tree>
    `;
    await Promise.resolve();

    const agent = createAgent();
    await agent.act({
      steps: [
        { ref: "Project tree", action: "expand", args: ["docs"] },
        { ref: "Project tree", action: "setValue", args: ["docs/guide.md"] },
      ],
    });
    await Promise.resolve();

    const guide = asInstance(
      document.querySelector('ui-tree-item[value="docs/guide.md"]'),
      HTMLElement,
    );
    expect(guide.getAttribute("aria-selected")).toBe("true");
  });
});
