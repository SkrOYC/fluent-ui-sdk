<script lang="ts">
  import { Button } from "../src/button/index.js"
  import {
    MessageBar,
    MessageBarActions,
    MessageBarBody,
    MessageBarDismiss,
    MessageBarTitle,
  } from "../src/message-bar/index.js"
  import { ToggleButton } from "../src/toggle-button/index.js"

  interface Props {
    onSave?: () => void
  }

  let { onSave }: Props = $props()
</script>

<div>
  <Button appearance="primary" size="large" shape="circular" onclick={onSave}>
    Save document
  </Button>
  <ToggleButton appearance="subtle" size="small">
    Mute audio
  </ToggleButton>
  <MessageBar intent="warning" aria-label="Storage warning">
    <MessageBarBody>
      <MessageBarTitle>Storage almost full</MessageBarTitle>
      Free up space to keep syncing.
    </MessageBarBody>
    <MessageBarActions>
      <MessageBarDismiss aria-label="Dismiss warning">×</MessageBarDismiss>
    </MessageBarActions>
  </MessageBar>
</div>
