import type { ComponentProps } from "solid-js";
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
} from "@ui-sdk/solid/tree";

export type TreeSize = "small" | "medium";
export type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

export type TreeProps<Mode extends TreeMode = "single"> = UiTreeProps<Mode> & {
  size?: TreeSize;
  appearance?: TreeAppearance;
};

export function Tree<Mode extends TreeMode = "single">(props: TreeProps<Mode>) {
  return (
    <UiTree
      {...props}
      data-size={props.size ?? "medium"}
      data-appearance={props.appearance ?? "subtle"}
      class={props.class ? `fluent-tree ${props.class}` : "fluent-tree"}
    />
  );
}

export type TreeItemProps = ComponentProps<typeof UiTreeItem>;

export function TreeItem(props: TreeItemProps) {
  return (
    <UiTreeItem
      {...props}
      class={props.class ? `fluent-tree-item ${props.class}` : "fluent-tree-item"}
    />
  );
}

export type TreeItemLabelProps = ComponentProps<typeof UiTreeItemLabel>;

export function TreeItemLabel(props: TreeItemLabelProps) {
  return (
    <UiTreeItemLabel
      {...props}
      class={props.class ? `fluent-tree-item-label ${props.class}` : "fluent-tree-item-label"}
    />
  );
}

export type TreeItemIndicatorProps = ComponentProps<typeof UiTreeItemIndicator>;

export function TreeItemIndicator(props: TreeItemIndicatorProps) {
  return (
    <UiTreeItemIndicator
      {...props}
      class={
        props.class ? `fluent-tree-item-indicator ${props.class}` : "fluent-tree-item-indicator"
      }
    />
  );
}

export type TreeItemCheckboxProps = ComponentProps<typeof UiTreeItemCheckbox>;

export function TreeItemCheckbox(props: TreeItemCheckboxProps) {
  return (
    <UiTreeItemCheckbox
      {...props}
      class={
        props.class ? `fluent-tree-item-checkbox ${props.class}` : "fluent-tree-item-checkbox"
      }
    />
  );
}

export type TreeGroupProps = ComponentProps<typeof UiTreeGroup>;

export function TreeGroup(props: TreeGroupProps) {
  return (
    <UiTreeGroup
      {...props}
      class={props.class ? `fluent-tree-group ${props.class}` : "fluent-tree-group"}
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
} from "@ui-sdk/solid/tree";
