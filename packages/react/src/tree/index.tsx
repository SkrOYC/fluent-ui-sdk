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
      data-size={size}
      data-appearance={appearance}
      className={className ? `fluent-tree ${className}` : "fluent-tree"}
    />
  );
}

export type TreeItemProps = ComponentProps<typeof UiTreeItem>;

export function TreeItem({ className, ...props }: TreeItemProps) {
  return (
    <UiTreeItem
      {...props}
      className={className ? `fluent-tree-item ${className}` : "fluent-tree-item"}
    />
  );
}

export type TreeItemLabelProps = ComponentProps<typeof UiTreeItemLabel>;

export function TreeItemLabel({ className, ...props }: TreeItemLabelProps) {
  return (
    <UiTreeItemLabel
      {...props}
      className={className ? `fluent-tree-item-label ${className}` : "fluent-tree-item-label"}
    />
  );
}

export type TreeItemIndicatorProps = ComponentProps<typeof UiTreeItemIndicator>;

export function TreeItemIndicator({ className, ...props }: TreeItemIndicatorProps) {
  return (
    <UiTreeItemIndicator
      {...props}
      className={
        className ? `fluent-tree-item-indicator ${className}` : "fluent-tree-item-indicator"
      }
    />
  );
}

export type TreeItemCheckboxProps = ComponentProps<typeof UiTreeItemCheckbox>;

export function TreeItemCheckbox({ className, ...props }: TreeItemCheckboxProps) {
  return (
    <UiTreeItemCheckbox
      {...props}
      className={
        className ? `fluent-tree-item-checkbox ${className}` : "fluent-tree-item-checkbox"
      }
    />
  );
}

export type TreeGroupProps = ComponentProps<typeof UiTreeGroup>;

export function TreeGroup({ className, ...props }: TreeGroupProps) {
  return (
    <UiTreeGroup
      {...props}
      className={className ? `fluent-tree-group ${className}` : "fluent-tree-group"}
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
