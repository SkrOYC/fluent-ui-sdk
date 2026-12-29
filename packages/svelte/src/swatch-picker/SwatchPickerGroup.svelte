<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { ColorPickerSwatches } from "@ui-sdk/svelte/color-picker";

  interface Props extends ComponentProps<typeof ColorPickerSwatches> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<ColorPickerSwatches
  {...rest}
  data-fluent="swatch-picker-group"
  class={className ? `fluent-swatch-picker-group ${className}` : "fluent-swatch-picker-group"}
/>
