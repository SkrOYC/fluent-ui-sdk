import { omit, type ComponentProps } from "solid-js";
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
import { mergeClass } from "../internal/index.js";

export type TreeSize = "small" | "medium";
export type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

export type TreeProps<Mode extends TreeMode = "single"> = UiTreeProps<Mode> & {
  size?: TreeSize;
  appearance?: TreeAppearance;
};

export function Tree<Mode extends TreeMode = "single">(props: TreeProps<Mode>) {
  const rest = omit(props, "size", "appearance", "class");
  return (
    <UiTree
      {...rest}
      data-fluent="tree"
      data-size={props.size ?? "medium"}
      data-appearance={props.appearance ?? "subtle"}
      class={mergeClass("fluent-tree", props.class)}
    />
  );
}

export type TreeItemProps = ComponentProps<typeof UiTreeItem>;

export function TreeItem(props: TreeItemProps) {
  const rest = omit(props, "class");
  return (
    <UiTreeItem
      {...rest}
      data-fluent="tree-item"
      class={mergeClass("fluent-tree-item", props.class)}
    />
  );
}

export type TreeItemLabelProps = ComponentProps<typeof UiTreeItemLabel>;

export function TreeItemLabel(props: TreeItemLabelProps) {
  const rest = omit(props, "class");
  return (
    <UiTreeItemLabel
      {...rest}
      data-fluent="tree-item-label"
      class={mergeClass("fluent-tree-item-label", props.class)}
    />
  );
}

export type TreeItemIndicatorProps = ComponentProps<typeof UiTreeItemIndicator>;

export function TreeItemIndicator(props: TreeItemIndicatorProps) {
  const rest = omit(props, "class");
  return (
    <UiTreeItemIndicator
      {...rest}
      data-fluent="tree-item-indicator"
      class={mergeClass("fluent-tree-item-indicator", props.class)}
    />
  );
}

export type TreeItemCheckboxProps = ComponentProps<typeof UiTreeItemCheckbox>;

export function TreeItemCheckbox(props: TreeItemCheckboxProps) {
  const rest = omit(props, "class");
  return (
    <UiTreeItemCheckbox
      {...rest}
      data-fluent="tree-item-checkbox"
      class={mergeClass("fluent-tree-item-checkbox", props.class)}
    />
  );
}

export type TreeGroupProps = ComponentProps<typeof UiTreeGroup>;

export function TreeGroup(props: TreeGroupProps) {
  const rest = omit(props, "class");
  return (
    <UiTreeGroup
      {...rest}
      data-fluent="tree-group"
      class={mergeClass("fluent-tree-group", props.class)}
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
