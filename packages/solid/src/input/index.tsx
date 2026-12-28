import type { ComponentProps } from "solid-js"
import {
  Input as UiInput,
  InputClear,
  InputGroup,
} from "@ui-sdk/solid/input"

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

export function Input(props: InputProps) {
  return (
    <UiInput
      {...props}
      data-fluent="input"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  )
}

export { InputClear, InputGroup }
