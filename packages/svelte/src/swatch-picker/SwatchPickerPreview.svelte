<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { ColorPickerSwatch } from "@ui-sdk/svelte/color-picker";

  interface Props extends ComponentProps<typeof ColorPickerSwatch> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<ColorPickerSwatch
  {...rest}
  data-fluent="swatch-picker-preview"
  class={className ? `fluent-swatch-picker-preview ${className}` : "fluent-swatch-picker-preview"}
/>
