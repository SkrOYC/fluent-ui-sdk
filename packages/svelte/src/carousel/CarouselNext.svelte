<script lang="ts">
  import { CarouselNext as UiCarouselNext } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselNext> = $props();
</script>

<UiCarouselNext
  data-fluent="carousel-next"
  class={className ? `fluent-carousel-next ${className}` : "fluent-carousel-next"}
  {...rest}
/>
