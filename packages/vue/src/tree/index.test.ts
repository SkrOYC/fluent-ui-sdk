import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/vue";
import { defineComponent, h, nextTick } from "vue";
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

describe("Fluent Vue Tree", () => {
  it("renders tree items, expands branches on click, and applies Fluent attributes", async () => {
    const TestHost = defineComponent({
      render() {
        return h(
          Tree,
          { "aria-label": "Workspace files", size: "small", appearance: "subtle-alpha" },
          {
            default: () => [
              h(
                TreeItem,
                { value: "src" },
                {
                  default: () => [
                    h(TreeItemIndicator),
                    h(TreeItemLabel, null, { default: () => "src" }),
                    h(TreeGroup, null, {
                      default: () =>
                        h(
                          TreeItem,
                          { value: "src/index.ts" },
                          {
                            default: () =>
                              h(TreeItemLabel, null, { default: () => "index.ts" }),
                          },
                        ),
                    }),
                  ],
                },
              ),
              h(
                TreeItem,
                { value: "readme" },
                {
                  default: () => h(TreeItemLabel, null, { default: () => "README.md" }),
                },
              ),
            ],
          },
        );
      },
    });

    render(TestHost);
    await nextTick();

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
    const TestHost = defineComponent({
      render() {
        return h(
          Tree,
          { "aria-label": "Project tree" },
          {
            default: () =>
              h(
                TreeItem,
                { value: "docs" },
                {
                  default: () => [
                    h(TreeItemIndicator),
                    h(TreeItemLabel, null, { default: () => "docs" }),
                    h(TreeGroup, null, {
                      default: () =>
                        h(
                          TreeItem,
                          { value: "docs/guide.md" },
                          {
                            default: () =>
                              h(TreeItemLabel, null, { default: () => "guide.md" }),
                          },
                        ),
                    }),
                  ],
                },
              ),
          },
        );
      },
    });

    render(TestHost);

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
