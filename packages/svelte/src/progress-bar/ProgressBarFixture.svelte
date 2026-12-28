<script lang="ts">
  import { ProgressBar } from "./index.js";
</script>

<ProgressBar
  value={0.5}
  max={1}
  shape="square"
  thickness="large"
  color="success"
  aria-label="Upload progress"
/>
<ProgressBar aria-label="Loading" />
