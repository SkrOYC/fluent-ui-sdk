"use client"

import type { ComponentProps } from "react"
import {
  Input as UiInput,
  InputClear,
  InputGroup,
} from "@ui-sdk/react/input"

export type InputAppearance =
  | "outline"
  | "underline"
  | "filled-darker"
  | "filled-lighter"
export type InputSize = "small" | "medium" | "large"

export type InputProps = Omit<ComponentProps<typeof UiInput>, "size"> & {
  appearance?: InputAppearance
  size?: InputSize
}

export function Input({
  appearance = "outline",
  size = "medium",
  ...rest
}: InputProps) {
  return (
    <UiInput
      data-fluent="input"
      data-appearance={appearance}
      data-size={size}
      {...rest}
    />
  )
}

export { InputClear, InputGroup }
