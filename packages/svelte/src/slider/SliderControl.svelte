<script lang="ts">
  import { SliderControl as UiSliderControl } from "@ui-sdk/svelte/slider";
  import type { ComponentProps } from "svelte";

  export type SliderControlProps = ComponentProps<typeof UiSliderControl>;

  let { ...rest }: SliderControlProps = $props();
</script>

<UiSliderControl data-fluent="slider-control" {...rest} />
