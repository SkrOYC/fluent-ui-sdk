<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { ColorPicker } from "@ui-sdk/svelte/color-picker";

  type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
  type SwatchPickerShape = "square" | "rounded" | "circular";
  type SwatchPickerLayout = "row" | "grid";

  interface Props extends ComponentProps<typeof ColorPicker> {
    size?: SwatchPickerSize;
    shape?: SwatchPickerShape;
    layout?: SwatchPickerLayout;
    class?: string;
  }

  let {
    size = "medium",
    shape = "rounded",
    layout = "row",
    class: className = "",
    ...rest
  }: Props = $props();
</script>

<ColorPicker
  {...rest}
  data-fluent="swatch-picker"
  data-size={size}
  data-shape={shape}
  data-layout={layout}
  class={className ? `fluent-swatch-picker ${className}` : "fluent-swatch-picker"}
/>
