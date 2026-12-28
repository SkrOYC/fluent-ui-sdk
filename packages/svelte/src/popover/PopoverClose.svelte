<script lang="ts">
  import { PopoverClose as UiPopoverClose } from "@ui-sdk/svelte/popover";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiPopoverClose> & {
    children?: Snippet;
  };

  let { children, ...rest }: Props = $props();
</script>

<UiPopoverClose {...rest} data-fluent="popover-close">
  {#if children}
    {@render children()}
  {/if}
</UiPopoverClose>
