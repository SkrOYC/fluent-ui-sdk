<script lang="ts">
  import { CarouselItem as UiCarouselItem } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselItem> = $props();
</script>

<UiCarouselItem
  data-fluent="carousel-item"
  class={className ? `fluent-carousel-item ${className}` : "fluent-carousel-item"}
  {...rest}
/>
