<script lang="ts">
  import { CarouselContent as UiCarouselContent } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselContent> = $props();
</script>

<UiCarouselContent
  data-fluent="carousel-content"
  class={className ? `fluent-carousel-content ${className}` : "fluent-carousel-content"}
  {...rest}
/>
