<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Checkbox as UiCheckbox } from "@ui-sdk/svelte/checkbox";

  export type CheckboxShape = "square" | "circular";
  export type CheckboxSize = "medium" | "large";

  type UiCheckboxProps = ComponentProps<typeof UiCheckbox>;

  interface Props extends UiCheckboxProps {
    shape?: CheckboxShape;
    size?: CheckboxSize;
    indeterminate?: boolean;
  }

  let {
    shape = "square",
    size = "medium",
    indeterminate,
    checked = $bindable(),
    children,
    ...rest
  }: Props = $props();

  const resolvedChecked = $derived(indeterminate ? "indeterminate" : checked);
</script>

{#if indeterminate}
  <UiCheckbox
    data-fluent="checkbox"
    data-shape={shape}
    data-size={size}
    checked={resolvedChecked}
    {...rest}
    {children}
  />
{:else}
  <UiCheckbox
    data-fluent="checkbox"
    data-shape={shape}
    data-size={size}
    bind:checked
    {...rest}
    {children}
  />
{/if}
