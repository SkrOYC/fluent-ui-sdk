<script lang="ts">
  import { Rating as UiRating } from "@ui-sdk/svelte/rating";
  import type { ComponentProps } from "svelte";

  export type RatingSize = "small" | "medium" | "large" | "extra-large";
  export type RatingColor = "neutral" | "brand" | "marigold";

  export type RatingProps = ComponentProps<typeof UiRating> & {
    size?: RatingSize;
    color?: RatingColor;
  };

  let { size = "medium", color = "neutral", ...rest }: RatingProps = $props();
</script>

<UiRating data-fluent="rating" data-size={size} data-color={color} {...rest} />
