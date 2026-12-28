"use client"

import type { ComponentProps } from "react"
import {
  Toggle as UiToggle,
  ToggleGroup,
  ToggleIcon,
} from "@ui-sdk/react/toggle"

export type ToggleButtonAppearance =
  | "secondary"
  | "primary"
  | "outline"
  | "subtle"
  | "transparent"
export type ToggleButtonSize = "small" | "medium" | "large"
export type ToggleButtonShape = "rounded" | "circular" | "square"

export type ToggleButtonProps = ComponentProps<typeof UiToggle> & {
  appearance?: ToggleButtonAppearance
  size?: ToggleButtonSize
  shape?: ToggleButtonShape
  iconOnly?: boolean
}

export function ToggleButton({
  appearance = "secondary",
  size = "medium",
  shape = "rounded",
  iconOnly = false,
  ...rest
}: ToggleButtonProps) {
  return (
    <UiToggle
      data-fluent="toggle-button"
      data-appearance={appearance}
      data-size={size}
      data-shape={shape}
      data-icon-only={iconOnly ? "true" : undefined}
      {...rest}
    />
  )
}

export { ToggleGroup, ToggleIcon }
