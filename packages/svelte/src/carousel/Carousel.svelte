<script lang="ts">
  import { Carousel as UiCarousel } from "@ui-sdk/svelte/carousel";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiCarousel> & {
    appearance?: "default" | "subtle" | "elevated";
  };

  let { appearance = "default", class: className, ...rest }: Props = $props();
</script>

<UiCarousel
  data-fluent="carousel"
  data-appearance={appearance}
  class={className ? `fluent-carousel ${className}` : "fluent-carousel"}
  {...rest}
/>
