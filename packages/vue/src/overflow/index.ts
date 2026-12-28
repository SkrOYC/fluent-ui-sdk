import { overflow } from "@fluent-ui-sdk/primitives/overflow";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(overflow, {
  root: "div",
  item: "div",
  divider: "div",
  "menu-trigger": "button",
});

export const Overflow: Component = parts.Root;
export const OverflowItem: Component = parts.Item;
export const OverflowDivider: Component = parts.Divider;
export const OverflowMenuTrigger: Component = parts.MenuTrigger;

export type {
  OverflowAxis,
  OverflowChangeReason,
  OverflowDirection,
  OverflowDividerProps,
  OverflowItemProps,
  OverflowOptions,
  OverflowPrimitive,
  OverflowState,
} from "@fluent-ui-sdk/primitives/overflow";
