<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Switch as UiSwitch } from "@ui-sdk/svelte/switch"

  export type SwitchLabelPosition = "after" | "before" | "above"

  type UiSwitchProps = ComponentProps<typeof UiSwitch>

  interface Props extends UiSwitchProps {
    labelPosition?: SwitchLabelPosition
  }

  let {
    labelPosition = "after",
    checked = $bindable(),
    children,
    ...rest
  }: Props = $props()
</script>

<UiSwitch
  data-fluent="switch"
  data-label-position={labelPosition}
  bind:checked
  {...rest}
  {children}
/>
