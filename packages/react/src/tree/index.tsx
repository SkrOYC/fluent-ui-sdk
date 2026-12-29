"use client";

import type { ComponentProps } from "react";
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
  type TreeMode,
  type TreeProps as UiTreeProps,
} from "@ui-sdk/react/tree";
import { mergeClass } from "../internal/index.js";

export type TreeSize = "small" | "medium";
export type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

export type TreeProps<Mode extends TreeMode = "single"> = UiTreeProps<Mode> & {
  size?: TreeSize;
  appearance?: TreeAppearance;
};

export function Tree<Mode extends TreeMode = "single">({
  size = "medium",
  appearance = "subtle",
  className,
  ...props
}: TreeProps<Mode>) {
  return (
    <UiTree
      {...props}
      data-fluent="tree"
      data-size={size}
      data-appearance={appearance}
      className={mergeClass("fluent-tree", className)}
    />
  );
}

export type TreeItemProps = ComponentProps<typeof UiTreeItem>;

export function TreeItem({ className, ...props }: TreeItemProps) {
  return (
    <UiTreeItem
      {...props}
      data-fluent="tree-item"
      className={mergeClass("fluent-tree-item", className)}
    />
  );
}

export type TreeItemLabelProps = ComponentProps<typeof UiTreeItemLabel>;

export function TreeItemLabel({ className, ...props }: TreeItemLabelProps) {
  return (
    <UiTreeItemLabel
      {...props}
      data-fluent="tree-item-label"
      className={mergeClass("fluent-tree-item-label", className)}
    />
  );
}

export type TreeItemIndicatorProps = ComponentProps<typeof UiTreeItemIndicator>;

export function TreeItemIndicator({ className, ...props }: TreeItemIndicatorProps) {
  return (
    <UiTreeItemIndicator
      {...props}
      data-fluent="tree-item-indicator"
      className={mergeClass("fluent-tree-item-indicator", className)}
    />
  );
}

export type TreeItemCheckboxProps = ComponentProps<typeof UiTreeItemCheckbox>;

export function TreeItemCheckbox({ className, ...props }: TreeItemCheckboxProps) {
  return (
    <UiTreeItemCheckbox
      {...props}
      data-fluent="tree-item-checkbox"
      className={mergeClass("fluent-tree-item-checkbox", className)}
    />
  );
}

export type TreeGroupProps = ComponentProps<typeof UiTreeGroup>;

export function TreeGroup({ className, ...props }: TreeGroupProps) {
  return (
    <UiTreeGroup
      {...props}
      data-fluent="tree-group"
      className={mergeClass("fluent-tree-group", className)}
    />
  );
}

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
  TreeActionDetails,
  TreeAnnouncement,
  TreeApi,
  TreeChangeOptions,
  TreeCheckStrategy,
  TreeCheckedChangeReason,
  TreeCheckedState,
  TreeCollection,
  TreeCollectionNode,
  TreeController,
  TreeExpandedChangeReason,
  TreeGroupState,
  TreeItemData,
  TreeItemPartProps,
  TreeItemState,
  TreeMode,
  TreeOptions,
  TreePrimitive,
  TreeRow,
  TreeState,
  TreeValue,
  TreeValueChangeReason,
} from "@ui-sdk/react/tree";
