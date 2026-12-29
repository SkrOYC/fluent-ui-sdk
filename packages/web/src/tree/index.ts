import "@ui-sdk/web/tree";
import { tagFluentParts } from "../internal/index.js";

export type TreeSize = "small" | "medium";
export type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

export const TREE_CLASSES = {
  root: "fluent-tree",
  item: "fluent-tree-item",
  label: "fluent-tree-item-label",
  indicator: "fluent-tree-item-indicator",
  checkbox: "fluent-tree-item-checkbox",
  group: "fluent-tree-group",
} as const;

export function applyFluentTree(
  el: HTMLElement,
  options: {
    size?: TreeSize;
    appearance?: TreeAppearance;
  } = {},
): () => void {
  el.setAttribute("data-fluent", "tree");
  el.setAttribute("data-size", options.size ?? "medium");
  el.setAttribute("data-appearance", options.appearance ?? "subtle");
  el.classList.add(TREE_CLASSES.root);

  return tagFluentParts(el, [
    { selector: "ui-tree-item", fluent: "tree-item", className: TREE_CLASSES.item },
    { selector: "ui-tree-item-label", fluent: "tree-item-label", className: TREE_CLASSES.label },
    {
      selector: "ui-tree-item-indicator",
      fluent: "tree-item-indicator",
      className: TREE_CLASSES.indicator,
    },
    {
      selector: "ui-tree-item-checkbox",
      fluent: "tree-item-checkbox",
      className: TREE_CLASSES.checkbox,
    },
    { selector: "ui-tree-group", fluent: "tree-group", className: TREE_CLASSES.group },
  ]);
}
