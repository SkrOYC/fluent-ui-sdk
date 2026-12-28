import { badge } from "@fluent-ui-sdk/primitives/badge";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(badge, {
  root: "span",
  icon: "span",
});

export const Badge: Component = parts.Root;
export const BadgeIcon: Component = parts.Icon;

export type {
  BadgeAppearance,
  BadgeColor,
  BadgeIconPosition,
  BadgeOptions,
  BadgeShape,
  BadgeSize,
} from "@fluent-ui-sdk/primitives/badge";
