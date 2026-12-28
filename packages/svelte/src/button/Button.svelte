<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Button as UiButton } from "@ui-sdk/svelte/button"

  export type ButtonAppearance =
    | "secondary"
    | "primary"
    | "outline"
    | "subtle"
    | "transparent"
  export type ButtonSize = "small" | "medium" | "large"
  export type ButtonShape = "rounded" | "circular" | "square"

  type UiButtonProps = ComponentProps<typeof UiButton>

  interface Props extends UiButtonProps {
    appearance?: ButtonAppearance
    size?: ButtonSize
    shape?: ButtonShape
    iconOnly?: boolean
  }

  let {
    appearance = "secondary",
    size = "medium",
    shape = "rounded",
    iconOnly = false,
    children,
    ...rest
  }: Props = $props()
</script>

<UiButton
  data-fluent="button"
  data-appearance={appearance}
  data-size={size}
  data-shape={shape}
  data-icon-only={iconOnly ? "true" : undefined}
  {...rest}
  {children}
/>
