<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Checkbox as UiCheckbox } from "@ui-sdk/svelte/checkbox";

  export type CheckboxShape = "square" | "circular";
  export type CheckboxSize = "medium" | "large";

  type UiCheckboxProps = ComponentProps<typeof UiCheckbox>;

  interface Props extends UiCheckboxProps {
    shape?: CheckboxShape;
    size?: CheckboxSize;
  }

  let {
    shape = "square",
    size = "medium",
    checked = $bindable(),
    children,
    ...rest
  }: Props = $props();
</script>

<UiCheckbox
  data-fluent="checkbox"
  data-shape={shape}
  data-size={size}
  bind:checked
  {...rest}
  {children}
/>
