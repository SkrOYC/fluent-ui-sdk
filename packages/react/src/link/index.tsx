"use client"

import {
  Button as UiButton,
  type ButtonProps as UiButtonProps,
} from "@ui-sdk/react/button"

export type LinkAppearance = "default" | "subtle"

export interface LinkProps extends UiButtonProps {
  appearance?: LinkAppearance
  inline?: boolean
}

export function Link({
  appearance = "default",
  inline = false,
  ...rest
}: LinkProps) {
  return (
    <UiButton
      data-fluent="link"
      data-appearance={appearance}
      data-inline={inline ? "true" : undefined}
      {...rest}
    />
  )
}
