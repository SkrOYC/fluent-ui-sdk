import { breadcrumb } from "@fluent-ui-sdk/primitives/breadcrumb";
import { createParts } from "@ui-sdk/web";

const parts = createParts(breadcrumb, {
  root: "fluent-breadcrumb",
  list: "fluent-breadcrumb-list",
  item: "fluent-breadcrumb-item",
  button: "fluent-breadcrumb-button",
  divider: "fluent-breadcrumb-divider",
});

export const Breadcrumb = parts.Root;
export const BreadcrumbList = parts.List;
export const BreadcrumbItem = parts.Item;
export const BreadcrumbButton = parts.Button;
export const BreadcrumbDivider = parts.Divider;

export type {
  BreadcrumbFocusMode,
  BreadcrumbOptions,
  BreadcrumbSize,
  BreadcrumbState,
} from "@fluent-ui-sdk/primitives/breadcrumb";
