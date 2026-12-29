import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";
import { createAgent } from "@ui-sdk/core/agent";
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from "../../dist/tree/index.js";
import { asInstance } from "@fluent-ui-sdk/test-utils/dom";

globalThis.__UI_SDK_STRICT__ = true;

@Component({
  standalone: true,
  imports: [Tree, TreeItem, TreeItemLabel, TreeItemIndicator, TreeGroup],
  template: `
    <div fluentTree aria-label="Workspace files" size="small" appearance="subtle-alpha">
      <div fluentTreeItem value="src">
        <span fluentTreeItemIndicator></span>
        <span fluentTreeItemLabel>src</span>
        <div fluentTreeGroup>
          <div fluentTreeItem value="src/index.ts">
            <span fluentTreeItemLabel>index.ts</span>
          </div>
        </div>
      </div>
      <div fluentTreeItem value="readme">
        <span fluentTreeItemLabel>README.md</span>
      </div>
    </div>
  `,
})
class TestHost {}

afterEach(() => {
  TestBed.resetTestingModule();
});

describe("Fluent Angular Tree", () => {
  it("renders tree items, expands branches on click, and applies Fluent attributes", () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const tree = asInstance(fixture.nativeElement.querySelector('[role="tree"]'), HTMLElement);
    expect(tree.classList.contains("fluent-tree")).toBe(true);
    expect(tree.getAttribute("data-size")).toBe("small");
    expect(tree.getAttribute("data-appearance")).toBe("subtle-alpha");

    const srcItem = asInstance(
      fixture.nativeElement.querySelector('[role="treeitem"]'),
      HTMLElement,
    );
    expect(srcItem.getAttribute("aria-expanded")).toBe("false");
    srcItem.click();
    fixture.detectChanges();
    expect(srcItem.getAttribute("aria-expanded")).toBe("true");
  });

  it("supports agent expand and setValue actions", async () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    const agent = createAgent();
    await agent.act({
      steps: [
        { ref: "Workspace files", action: "expand", args: ["src"] },
        { ref: "Workspace files", action: "setValue", args: ["src/index.ts"] },
      ],
    });
    fixture.detectChanges();

    const indexItem = asInstance(
      fixture.nativeElement.querySelector('[role="treeitem"][data-level="2"]'),
      HTMLElement,
    );
    expect(indexItem.getAttribute("aria-selected")).toBe("true");
  });
});
