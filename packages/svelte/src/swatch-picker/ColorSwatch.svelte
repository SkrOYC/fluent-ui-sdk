<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { ColorPickerSwatchItem } from "@ui-sdk/svelte/color-picker";

  interface Props extends ComponentProps<typeof ColorPickerSwatchItem> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<ColorPickerSwatchItem
  {...rest}
  data-fluent="swatch-picker-swatch"
  class={className ? `fluent-color-swatch ${className}` : "fluent-color-swatch"}
/>
