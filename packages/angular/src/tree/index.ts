import { Directive, input } from "@angular/core";
import {
  Tree as UiTree,
  TreeGroup as UiTreeGroup,
  TreeItem as UiTreeItem,
  TreeItemCheckbox as UiTreeItemCheckbox,
  TreeItemIndicator as UiTreeItemIndicator,
  TreeItemLabel as UiTreeItemLabel,
  TreeItems,
  createTreeController,
  toggleTreeChecked,
  treeCheckedStates,
  treeFromPaths,
  visibleTreeRows,
} from "@ui-sdk/angular/tree";

export type TreeSize = "small" | "medium";
export type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

@Directive({
  selector: "[fluentTree]",
  exportAs: "fluentTree",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTree,
      inputs: [
        "debug",
        "items",
        "paths",
        "mode",
        "value",
        "defaultValue",
        "activation",
        "expanded",
        "defaultExpanded",
        "expandOnPress",
        "checkable",
        "checked",
        "defaultChecked",
        "checkStrategy",
        "pendingAnnouncement",
        "loadChildren",
        "current",
        "disabled",
        "focusableWhenDisabled",
        "keepMounted",
        "hiddenUntilFound",
        "announcement",
        "controller",
      ],
      outputs: [
        "action",
        "valueChange",
        "beforeValueChange",
        "expandedChange",
        "beforeExpandedChange",
        "checkedChange",
        "beforeCheckedChange",
        "highlight",
      ],
    },
  ],
  host: {
    "data-fluent": "tree",
    class: "fluent-tree",
    "[attr.data-size]": "size()",
    "[attr.data-appearance]": "appearance()",
  },
})
export class Tree {
  readonly size = input<TreeSize>("medium");
  readonly appearance = input<TreeAppearance>("subtle");
}

@Directive({
  selector: "[fluentTreeItem]",
  exportAs: "fluentTreeItem",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTreeItem,
      inputs: ["value", "branch", "disabled", "label"],
    },
  ],
  host: {
    "data-fluent": "tree-item",
    class: "fluent-tree-item",
  },
})
export class TreeItem {}

@Directive({
  selector: "[fluentTreeItemLabel]",
  exportAs: "fluentTreeItemLabel",
  standalone: true,
  hostDirectives: [UiTreeItemLabel],
  host: {
    "data-fluent": "tree-item-label",
    class: "fluent-tree-item-label",
  },
})
export class TreeItemLabel {}

@Directive({
  selector: "[fluentTreeItemIndicator]",
  exportAs: "fluentTreeItemIndicator",
  standalone: true,
  hostDirectives: [UiTreeItemIndicator],
  host: {
    "data-fluent": "tree-item-indicator",
    class: "fluent-tree-item-indicator",
  },
})
export class TreeItemIndicator {}

@Directive({
  selector: "[fluentTreeItemCheckbox]",
  exportAs: "fluentTreeItemCheckbox",
  standalone: true,
  hostDirectives: [UiTreeItemCheckbox],
  host: {
    "data-fluent": "tree-item-checkbox",
    class: "fluent-tree-item-checkbox",
  },
})
export class TreeItemCheckbox {}

@Directive({
  selector: "[fluentTreeGroup]",
  exportAs: "fluentTreeGroup",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTreeGroup,
      inputs: ["keepMounted", "hiddenUntilFound", "uiTreeGroup"],
    },
  ],
  host: {
    "data-fluent": "tree-group",
    class: "fluent-tree-group",
  },
})
export class TreeGroup {}

export {
  TreeItems,
  createTreeController,
  toggleTreeChecked,
  treeCheckedStates,
  treeFromPaths,
  visibleTreeRows,
};
export type {
  ListHighlightDetails,
  TreeAction,
  TreeActionDetails,
  TreeAnnouncement,
  TreeApi,
  TreeChangeOptions,
  TreeCheckStrategy,
  TreeCheckedChange,
  TreeCheckedChangeReason,
  TreeCheckedState,
  TreeCollection,
  TreeCollectionNode,
  TreeController,
  TreeExpandedChange,
  TreeExpandedChangeReason,
  TreeGroupProps,
  TreeGroupState,
  TreeHighlight,
  TreeItemData,
  TreeItemPartProps,
  TreeItemProps,
  TreeItemState,
  TreeMode,
  TreeOptions,
  TreePrimitive,
  TreeRow,
  TreeState,
  TreeValue,
  TreeValueChange,
  TreeValueChangeReason,
} from "@ui-sdk/angular/tree";
