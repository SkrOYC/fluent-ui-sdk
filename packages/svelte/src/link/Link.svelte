<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Button as UiButton } from "@ui-sdk/svelte/button"

  export type LinkAppearance = "default" | "subtle"

  type UiButtonProps = ComponentProps<typeof UiButton>

  interface Props extends UiButtonProps {
    appearance?: LinkAppearance
    inline?: boolean
  }

  let {
    appearance = "default",
    inline = false,
    children,
    ...rest
  }: Props = $props()
</script>

<UiButton
  data-fluent="link"
  data-appearance={appearance}
  data-inline={inline ? "true" : undefined}
  {...rest}
  {children}
/>
