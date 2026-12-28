import { breadcrumb } from "@fluent-ui-sdk/primitives/breadcrumb";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(breadcrumb, {
  root: "nav",
  list: "ol",
  item: "li",
  button: "button",
  divider: "li",
});

export const Breadcrumb: Component = parts.Root;
export const BreadcrumbList: Component = parts.List;
export const BreadcrumbItem: Component = parts.Item;
export const BreadcrumbButton: Component = parts.Button;
export const BreadcrumbDivider: Component = parts.Divider;

export type {
  BreadcrumbFocusMode,
  BreadcrumbOptions,
  BreadcrumbSize,
  BreadcrumbState,
} from "@fluent-ui-sdk/primitives/breadcrumb";
