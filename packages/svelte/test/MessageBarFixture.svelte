<script lang="ts">
  import {
    MessageBar,
    MessageBarActions,
    MessageBarBody,
    MessageBarDismiss,
    MessageBarTitle,
  } from "../src/message-bar/index.js";
</script>

<MessageBar intent="warning" aria-label="Storage warning">
  <MessageBarBody>
    <MessageBarTitle>Storage almost full</MessageBarTitle>
    Free up space to keep syncing.
  </MessageBarBody>
  <MessageBarActions>
    <MessageBarDismiss aria-label="Dismiss warning">×</MessageBarDismiss>
  </MessageBarActions>
</MessageBar>
