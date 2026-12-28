<script lang="ts">
  import { Button } from "../src/button/index.js"

  interface Props {
    onSave?: () => void
  }

  let { onSave }: Props = $props()
</script>

<Button appearance="primary" size="large" shape="circular" onclick={onSave}>
  Save document
</Button>
