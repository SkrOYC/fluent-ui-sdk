<script lang="ts">
  import { SliderThumb as UiSliderThumb } from "@ui-sdk/svelte/slider";
  import type { ComponentProps } from "svelte";

  export type SliderThumbProps = ComponentProps<typeof UiSliderThumb>;

  let { ...rest }: SliderThumbProps = $props();
</script>

<UiSliderThumb data-fluent="slider-thumb" {...rest} />
