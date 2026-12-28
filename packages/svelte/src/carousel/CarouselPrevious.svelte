<script lang="ts">
  import { CarouselPrevious as UiCarouselPrevious } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselPrevious> = $props();
</script>

<UiCarouselPrevious
  data-fluent="carousel-previous"
  class={className ? `fluent-carousel-previous ${className}` : "fluent-carousel-previous"}
  {...rest}
/>
