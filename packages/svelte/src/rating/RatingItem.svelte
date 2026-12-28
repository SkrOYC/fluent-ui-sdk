<script lang="ts">
  import { RatingItem as UiRatingItem } from "@ui-sdk/svelte/rating";
  import type { ComponentProps } from "svelte";

  export type RatingItemProps = ComponentProps<typeof UiRatingItem>;

  let { ...rest }: RatingItemProps = $props();
</script>

<UiRatingItem data-fluent="rating-item" {...rest} />
