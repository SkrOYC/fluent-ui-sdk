<script lang="ts">
  import { TooltipArrow as UiTooltipArrow } from "@ui-sdk/svelte/tooltip";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiTooltipArrow>;

  let props: Props = $props();
</script>

<UiTooltipArrow {...props} data-fluent="tooltip-arrow" />
