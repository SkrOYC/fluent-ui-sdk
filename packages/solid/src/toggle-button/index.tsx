import type { ComponentProps } from "solid-js"
import {
  Toggle as UiToggle,
  ToggleGroup,
  ToggleIcon,
} from "@ui-sdk/solid/toggle"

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

export function ToggleButton(props: ToggleButtonProps) {
  return (
    <UiToggle
      {...props}
      data-fluent="toggle-button"
      data-appearance={props.appearance ?? "secondary"}
      data-size={props.size ?? "medium"}
      data-shape={props.shape ?? "rounded"}
      data-icon-only={props.iconOnly ? "true" : undefined}
    />
  )
}

export { ToggleGroup, ToggleIcon }
