<script lang="ts">
  import { TooltipContent as UiTooltipContent } from "@ui-sdk/svelte/tooltip";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiTooltipContent> & {
    appearance?: "normal" | "inverted";
    children?: Snippet;
  };

  let { appearance = "normal", children, ...rest }: Props = $props();
</script>

<UiTooltipContent
  {...rest}
  data-fluent="tooltip-content"
  data-appearance={appearance}
>
  {#if children}
    {@render children()}
  {/if}
</UiTooltipContent>
