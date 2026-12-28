<script lang="ts">
  import { PopoverTitle as UiPopoverTitle } from "@ui-sdk/svelte/popover";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiPopoverTitle> & {
    children?: Snippet;
  };

  let { children, ...rest }: Props = $props();
</script>

<UiPopoverTitle {...rest} data-fluent="teaching-popover-title">
  {#if children}
    {@render children()}
  {/if}
</UiPopoverTitle>
