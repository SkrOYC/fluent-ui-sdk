import { overflow } from "@fluent-ui-sdk/primitives/overflow";
import { createParts } from "@ui-sdk/web";

const parts = createParts(overflow, {
  root: "fluent-overflow",
  item: "fluent-overflow-item",
  divider: "fluent-overflow-divider",
  "menu-trigger": "fluent-overflow-menu-trigger",
});

export const Overflow = parts.Root;
export const OverflowItem = parts.Item;
export const OverflowDivider = parts.Divider;
export const OverflowMenuTrigger = parts.MenuTrigger;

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
