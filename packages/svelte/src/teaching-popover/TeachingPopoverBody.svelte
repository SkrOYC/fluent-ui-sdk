<script lang="ts">
  import { PopoverDescription as UiPopoverDescription } from "@ui-sdk/svelte/popover";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiPopoverDescription> & {
    children?: Snippet;
  };

  let { children, ...rest }: Props = $props();
</script>

<UiPopoverDescription {...rest} data-fluent="teaching-popover-body">
  {#if children}
    {@render children()}
  {/if}
</UiPopoverDescription>
