import type { JSX } from "@solidjs/web";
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
      class={mergeClass("fluent-tree", props.class)}
    />
  );
}

export type TreeItemProps = ComponentProps<typeof UiTreeItem>;

export function TreeItem(props: TreeItemProps) {
  return <UiTreeItem {...props} class={mergeClass("fluent-tree-item", props.class)} />;
}

export type TreeItemLabelProps = ComponentProps<typeof UiTreeItemLabel>;

export function TreeItemLabel(props: TreeItemLabelProps) {
  return <UiTreeItemLabel {...props} class={mergeClass("fluent-tree-item-label", props.class)} />;
}

export type TreeItemIndicatorProps = ComponentProps<typeof UiTreeItemIndicator>;

export function TreeItemIndicator(props: TreeItemIndicatorProps) {
  return (
    <UiTreeItemIndicator {...props} class={mergeClass("fluent-tree-item-indicator", props.class)} />
  );
}

export type TreeItemCheckboxProps = ComponentProps<typeof UiTreeItemCheckbox>;

export function TreeItemCheckbox(props: TreeItemCheckboxProps) {
  return (
    <UiTreeItemCheckbox {...props} class={mergeClass("fluent-tree-item-checkbox", props.class)} />
  );
}

export type TreeGroupProps = ComponentProps<typeof UiTreeGroup>;

export function TreeGroup(props: TreeGroupProps) {
  return <UiTreeGroup {...props} class={mergeClass("fluent-tree-group", props.class)} />;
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

function mergeClass<S>(
  base: string,
  cls: JSX.ClassValue | ((state: S) => JSX.ClassValue) | undefined,
): JSX.ClassValue | ((state: S) => JSX.ClassValue) {
  if (typeof cls === "function") {
    return (state: S) => [base, cls(state)];
  }
  return [base, cls];
}
