"use client"

import { breadcrumb } from "@fluent-ui-sdk/primitives/breadcrumb"
import { createParts } from "@ui-sdk/react/primitive"

const {
  Root: Breadcrumb,
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Button: BreadcrumbButton,
  Divider: BreadcrumbDivider,
} = createParts(breadcrumb, {
  root: "nav",
  list: "ol",
  item: "li",
  button: "button",
  divider: "li",
})

export {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  BreadcrumbList,
}
export type {
  BreadcrumbFocusMode,
  BreadcrumbOptions,
  BreadcrumbSize,
  BreadcrumbState,
} from "@fluent-ui-sdk/primitives/breadcrumb"
