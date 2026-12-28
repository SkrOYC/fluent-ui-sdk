<script lang="ts">
  import { SliderValue as UiSliderValue } from "@ui-sdk/svelte/slider";
  import type { ComponentProps } from "svelte";

  export type SliderValueProps = ComponentProps<typeof UiSliderValue>;

  let { ...rest }: SliderValueProps = $props();
</script>

<UiSliderValue data-fluent="slider-value" {...rest} />
