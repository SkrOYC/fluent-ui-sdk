<script lang="ts">
  import {
    Toolbar,
    ToolbarButton,
    ToolbarDivider,
    ToolbarGroup,
  } from "../../src/../src/toolbar/index.js";

  let { onBold }: { onBold?: () => void } = $props();
</script>

<Toolbar aria-label="Formatting" size="small">
  <ToolbarGroup aria-label="Text styles">
    <ToolbarButton appearance="primary" onclick={() => onBold?.()}>Bold</ToolbarButton>
    <ToolbarButton>Italic</ToolbarButton>
  </ToolbarGroup>
  <ToolbarDivider />
  <ToolbarButton>Underline</ToolbarButton>
</Toolbar>
