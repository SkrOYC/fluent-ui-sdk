<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Input as UiInput } from "@ui-sdk/svelte/input"

  export type InputAppearance =
    | "outline"
    | "underline"
    | "filled-darker"
    | "filled-lighter"
  export type InputSize = "small" | "medium" | "large"

  type UiInputProps = ComponentProps<typeof UiInput>

  interface Props extends Omit<UiInputProps, "size" | "value"> {
    appearance?: InputAppearance
    size?: InputSize
    value?: string
  }

  let {
    appearance = "outline",
    size = "medium",
    value = $bindable(),
    ...rest
  }: Props = $props()
</script>

<UiInput
  data-fluent="input"
  data-appearance={appearance}
  data-size={size}
  bind:value
  {...rest}
/>
