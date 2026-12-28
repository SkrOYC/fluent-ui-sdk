<script lang="ts">
  import { CarouselIndicator as UiCarouselIndicator } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselIndicator> = $props();
</script>

<UiCarouselIndicator
  data-fluent="carousel-indicator"
  class={className ? `fluent-carousel-indicator ${className}` : "fluent-carousel-indicator"}
  {...rest}
/>
