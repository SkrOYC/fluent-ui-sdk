import { defineComponent, h, type PropType } from "vue";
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
} from "@ui-sdk/vue/tree";

export type TreeSize = "small" | "medium";
export type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

export const Tree = defineComponent({
  name: "FluentTree",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<TreeSize>,
      default: "medium",
    },
    appearance: {
      type: String as PropType<TreeAppearance>,
      default: "subtle",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTree,
        {
          ...attrs,
          "data-fluent": "tree",
          "data-size": props.size,
          "data-appearance": props.appearance,
          class: ["fluent-tree", attrs.class],
        },
        slots,
      );
  },
});

export const TreeItem = defineComponent({
  name: "FluentTreeItem",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTreeItem,
        {
          ...attrs,
          value: props.value,
          "data-fluent": "tree-item",
          class: ["fluent-tree-item", attrs.class],
        },
        slots,
      );
  },
});

export const TreeItemLabel = defineComponent({
  name: "FluentTreeItemLabel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiTreeItemLabel,
        {
          ...attrs,
          "data-fluent": "tree-item-label",
          class: ["fluent-tree-item-label", attrs.class],
        },
        slots,
      );
  },
});

export const TreeItemIndicator = defineComponent({
  name: "FluentTreeItemIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiTreeItemIndicator,
        {
          ...attrs,
          "data-fluent": "tree-item-indicator",
          class: ["fluent-tree-item-indicator", attrs.class],
        },
        slots,
      );
  },
});

export const TreeItemCheckbox = defineComponent({
  name: "FluentTreeItemCheckbox",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiTreeItemCheckbox,
        {
          ...attrs,
          "data-fluent": "tree-item-checkbox",
          class: ["fluent-tree-item-checkbox", attrs.class],
        },
        slots,
      );
  },
});

export const TreeGroup = defineComponent({
  name: "FluentTreeGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiTreeGroup,
        {
          ...attrs,
          "data-fluent": "tree-group",
          class: ["fluent-tree-group", attrs.class],
        },
        slots,
      );
  },
});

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
  TreeGroupProps,
  TreeGroupState,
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
  TreeValueChangeReason,
} from "@ui-sdk/vue/tree";
