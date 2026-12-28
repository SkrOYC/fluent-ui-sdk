import { badge } from "@fluent-ui-sdk/primitives/badge";
import { createParts } from "@ui-sdk/web";

const parts = createParts(badge, {
  root: "fluent-badge",
  icon: "fluent-badge-icon",
});

export const Badge = parts.Root;
export const BadgeIcon = parts.Icon;

export type {
  BadgeAppearance,
  BadgeColor,
  BadgeIconPosition,
  BadgeOptions,
  BadgeShape,
  BadgeSize,
} from "@fluent-ui-sdk/primitives/badge";
