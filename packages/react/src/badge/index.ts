"use client";

import { badge } from "@fluent-ui-sdk/primitives/badge";
import { createParts } from "@ui-sdk/react/primitive";

const { Root: Badge, Icon: BadgeIcon } = createParts(badge, {
  root: "span",
  icon: "span",
});

export { Badge, BadgeIcon };
export type {
  BadgeAppearance,
  BadgeColor,
  BadgeIconPosition,
  BadgeOptions,
  BadgeShape,
  BadgeSize,
} from "@fluent-ui-sdk/primitives/badge";
