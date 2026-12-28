"use client"

import {
  Button as UiButton,
  type ButtonProps as UiButtonProps,
} from "@ui-sdk/react/button"

export type ButtonAppearance =
  | "secondary"
  | "primary"
  | "outline"
  | "subtle"
  | "transparent"
export type ButtonSize = "small" | "medium" | "large"
export type ButtonShape = "rounded" | "circular" | "square"

export interface ButtonProps extends UiButtonProps {
  appearance?: ButtonAppearance
  size?: ButtonSize
  shape?: ButtonShape
  iconOnly?: boolean
}

export function Button({
  appearance = "secondary",
  size = "medium",
  shape = "rounded",
  iconOnly = false,
  ...rest
}: ButtonProps) {
  return (
    <UiButton
      data-fluent="button"
      data-appearance={appearance}
      data-size={size}
      data-shape={shape}
      data-icon-only={iconOnly ? "true" : undefined}
      {...rest}
    />
  )
}
