<script lang="ts">
  import Slider, { type SliderSize } from "./Slider.svelte";
  import SliderControl from "./SliderControl.svelte";
  import SliderTrack from "./SliderTrack.svelte";
  import SliderIndicator from "./SliderIndicator.svelte";
  import SliderThumb from "./SliderThumb.svelte";
  import SliderValue from "./SliderValue.svelte";

  let {
    size = "medium",
    defaultValue = 25,
    onValueChange,
  }: {
    size?: SliderSize;
    defaultValue?: number;
    onValueChange?: (value: number | number[]) => void;
  } = $props();
</script>

<Slider {size} {defaultValue} min={0} max={100} step={5} {onValueChange}>
  <SliderControl>
    <SliderTrack>
      <SliderIndicator />
      <SliderThumb aria-label="Volume" />
    </SliderTrack>
  </SliderControl>
  <SliderValue />
</Slider>
