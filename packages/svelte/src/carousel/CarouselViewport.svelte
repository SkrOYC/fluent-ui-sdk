<script lang="ts">
  import { CarouselViewport as UiCarouselViewport } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselViewport> = $props();
</script>

<UiCarouselViewport
  data-fluent="carousel-viewport"
  class={className ? `fluent-carousel-viewport ${className}` : "fluent-carousel-viewport"}
  {...rest}
/>
