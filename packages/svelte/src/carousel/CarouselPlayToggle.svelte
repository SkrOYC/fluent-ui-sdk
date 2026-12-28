<script lang="ts">
  import { CarouselPlayToggle as UiCarouselPlayToggle } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselPlayToggle> = $props();
</script>

<UiCarouselPlayToggle
  data-fluent="carousel-play-toggle"
  class={className ? `fluent-carousel-play-toggle ${className}` : "fluent-carousel-play-toggle"}
  {...rest}
/>
