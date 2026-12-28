<script lang="ts">
  import Slider, { type SliderSize } from "../../src/../src/slider/Slider.svelte";
  import SliderControl from "../../src/../src/slider/SliderControl.svelte";
  import SliderTrack from "../../src/../src/slider/SliderTrack.svelte";
  import SliderIndicator from "../../src/../src/slider/SliderIndicator.svelte";
  import SliderThumb from "../../src/../src/slider/SliderThumb.svelte";
  import SliderValue from "../../src/../src/slider/SliderValue.svelte";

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
