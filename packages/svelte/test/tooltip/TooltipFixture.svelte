<script lang="ts">
  import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipShortcut,
    TooltipTrigger,
  } from "../../src/../src/tooltip/index.js";

  let {
    appearance = "normal",
    delay = 0,
  }: {
    appearance?: "normal" | "inverted";
    delay?: number;
  } = $props();
</script>

<Tooltip {delay} shortcut="mod+s">
  <TooltipTrigger>Save</TooltipTrigger>
  <TooltipContent {appearance}>
    <TooltipArrow />
    Save changes
    <TooltipShortcut />
  </TooltipContent>
</Tooltip>
