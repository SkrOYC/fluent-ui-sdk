"use client";

import { overflow } from "@fluent-ui-sdk/primitives/overflow";
import { createParts } from "@ui-sdk/react/primitive";

const {
  Root: Overflow,
  Item: OverflowItem,
  Divider: OverflowDivider,
  MenuTrigger: OverflowMenuTrigger,
} = createParts(overflow, {
  root: "div",
  item: "div",
  divider: "div",
  "menu-trigger": "button",
});

export { Overflow, OverflowDivider, OverflowItem, OverflowMenuTrigger };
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
