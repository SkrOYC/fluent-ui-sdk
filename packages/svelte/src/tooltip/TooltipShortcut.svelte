<script lang="ts">
  import { TooltipShortcut as UiTooltipShortcut } from "@ui-sdk/svelte/tooltip";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiTooltipShortcut> & {
    children?: Snippet;
  };

  let { children, ...rest }: Props = $props();
</script>

<UiTooltipShortcut {...rest} data-fluent="tooltip-shortcut">
  {#if children}
    {@render children()}
  {/if}
</UiTooltipShortcut>
