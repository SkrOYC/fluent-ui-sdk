<script lang="ts">
  import { Textarea } from "../../src/../src/textarea/index.js";
  let value = $state("Draft");
</script>

<Textarea
  appearance="filled-darker"
  size="large"
  resize="vertical"
  aria-label="Notes"
  bind:value
/>
<output data-testid="val">{value}</output>
