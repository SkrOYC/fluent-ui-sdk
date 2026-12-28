<script lang="ts">
  import Rating from "./Rating.svelte";
  import RatingItem from "./RatingItem.svelte";
</script>

<Rating aria-label="Product rating" size="large" color="marigold" defaultValue={2} max={5}>
  <RatingItem>★</RatingItem>
</Rating>
