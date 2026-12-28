import { definePrimitive } from "@ui-sdk/core"

export type BadgeAppearance = "filled" | "ghost" | "outline" | "tint"
export type BadgeColor =
  | "brand"
  | "danger"
  | "important"
  | "informative"
  | "severe"
  | "subtle"
  | "success"
  | "warning"
export type BadgeShape = "circular" | "rounded" | "square"
export type BadgeSize =
  | "tiny"
  | "extra-small"
  | "small"
  | "medium"
  | "large"
  | "extra-large"
export type BadgeIconPosition = "before" | "after"

export interface BadgeOptions {
  appearance?: BadgeAppearance
  color?: BadgeColor
  shape?: BadgeShape
  size?: BadgeSize
  iconPosition?: BadgeIconPosition
}

export const badge = definePrimitive({
  name: "badge",
  options: {
    appearance: "string",
    color: "string",
    shape: "string",
    size: "string",
    iconPosition: "string",
  },
  controlled: [],
  state: (options: BadgeOptions) => ({
    appearance: (options.appearance ?? "filled") as BadgeAppearance,
    color: (options.color ?? "brand") as BadgeColor,
    shape: (options.shape ?? "circular") as BadgeShape,
    size: (options.size ?? "medium") as BadgeSize,
    iconPosition: (options.iconPosition ?? "before") as BadgeIconPosition,
  }),
  sync: (options) => {
    const next: Partial<{
      appearance: BadgeAppearance
      color: BadgeColor
      shape: BadgeShape
      size: BadgeSize
      iconPosition: BadgeIconPosition
    }> = {}
    if (options.appearance !== undefined) {
      next.appearance = options.appearance
    }
    if (options.color !== undefined) {
      next.color = options.color
    }
    if (options.shape !== undefined) {
      next.shape = options.shape
    }
    if (options.size !== undefined) {
      next.size = options.size
    }
    if (options.iconPosition !== undefined) {
      next.iconPosition = options.iconPosition
    }
    return next
  },
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({
        "data-fluent": "badge",
        "data-appearance": state.appearance,
        "data-color": state.color,
        "data-shape": state.shape,
        "data-size": state.size,
        "data-icon-position": state.iconPosition,
      }),
    }),
    icon: slot({
      attrs: () => ({
        "data-fluent": "badge-icon",
        "aria-hidden": "true",
      }),
    }),
  }),
})
