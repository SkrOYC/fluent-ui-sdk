<script lang="ts">
  import { SliderIndicator as UiSliderIndicator } from "@ui-sdk/svelte/slider";
  import type { ComponentProps } from "svelte";

  export type SliderIndicatorProps = ComponentProps<typeof UiSliderIndicator>;

  let { ...rest }: SliderIndicatorProps = $props();
</script>

<UiSliderIndicator data-fluent="slider-indicator" {...rest} />
