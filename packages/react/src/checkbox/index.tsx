"use client"

import type { ComponentProps } from "react"
import {
  Checkbox as UiCheckbox,
  CheckboxGroup,
  CheckboxIndicator,
} from "@ui-sdk/react/checkbox"

export type CheckboxShape = "square" | "circular"
export type CheckboxSize = "medium" | "large"

export type CheckboxProps = ComponentProps<typeof UiCheckbox> & {
  shape?: CheckboxShape
  size?: CheckboxSize
}

export function Checkbox({
  shape = "square",
  size = "medium",
  ...rest
}: CheckboxProps) {
  return (
    <UiCheckbox
      data-fluent="checkbox"
      data-shape={shape}
      data-size={size}
      {...rest}
    />
  )
}

export { CheckboxGroup, CheckboxIndicator }
