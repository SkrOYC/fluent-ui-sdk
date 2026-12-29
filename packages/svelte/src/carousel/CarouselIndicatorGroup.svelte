<script lang="ts">
  import { CarouselIndicatorGroup as UiCarouselIndicatorGroup } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiCarouselIndicatorGroup> = $props();
</script>

<UiCarouselIndicatorGroup
  data-fluent="carousel-indicator-group"
  class={
    className ? `fluent-carousel-indicator-group ${className}` : "fluent-carousel-indicator-group"
  }
  {...rest}
/>
