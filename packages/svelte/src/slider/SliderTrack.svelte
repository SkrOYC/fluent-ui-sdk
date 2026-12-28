<script lang="ts">
  import { SliderTrack as UiSliderTrack } from "@ui-sdk/svelte/slider";
  import type { ComponentProps } from "svelte";

  export type SliderTrackProps = ComponentProps<typeof UiSliderTrack>;

  let { ...rest }: SliderTrackProps = $props();
</script>

<UiSliderTrack data-fluent="slider-track" {...rest} />
