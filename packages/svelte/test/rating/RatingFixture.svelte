<script lang="ts">
  import Rating from "../../src/../src/rating/Rating.svelte";
  import RatingItem from "../../src/../src/rating/RatingItem.svelte";
</script>

<Rating aria-label="Product rating" size="large" color="marigold" defaultValue={2} max={5}>
  <RatingItem>★</RatingItem>
</Rating>
