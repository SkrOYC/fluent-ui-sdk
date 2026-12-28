<script lang="ts">
  import { Slider as UiSlider } from "@ui-sdk/svelte/slider";
  import type { ComponentProps } from "svelte";

  export type SliderSize = "small" | "medium";

  export type SliderProps = ComponentProps<typeof UiSlider> & {
    size?: SliderSize;
  };

  let { size = "medium", ...rest }: SliderProps = $props();
</script>

<UiSlider data-fluent="slider" data-size={size} {...rest} />
