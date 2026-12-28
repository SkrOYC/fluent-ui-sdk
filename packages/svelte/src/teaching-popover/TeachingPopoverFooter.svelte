<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLDivElement> & {
    layout?: "horizontal" | "vertical";
    children?: Snippet;
  };

  let { layout = "horizontal", children, ...rest }: Props = $props();
</script>

<div {...rest} data-fluent="teaching-popover-footer" data-layout={layout}>
  {#if children}
    {@render children()}
  {/if}
</div>
