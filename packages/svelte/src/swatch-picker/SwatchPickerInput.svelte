<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { ColorPickerInput } from "@ui-sdk/svelte/color-picker";

  interface Props extends ComponentProps<typeof ColorPickerInput> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<ColorPickerInput
  {...rest}
  class={className ? `fluent-swatch-picker-input ${className}` : "fluent-swatch-picker-input"}
/>
