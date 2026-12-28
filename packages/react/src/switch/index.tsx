"use client"

import type { ComponentProps } from "react"
import { Switch as UiSwitch, SwitchThumb } from "@ui-sdk/react/switch"

export type SwitchLabelPosition = "after" | "before" | "above"

export type SwitchProps = ComponentProps<typeof UiSwitch> & {
  labelPosition?: SwitchLabelPosition
}

export function Switch({
  labelPosition = "after",
  ...rest
}: SwitchProps) {
  return (
    <UiSwitch
      data-fluent="switch"
      data-label-position={labelPosition}
      {...rest}
    />
  )
}

export { SwitchThumb }
