<script lang="ts">
  import { PopoverContent as UiPopoverContent } from "@ui-sdk/svelte/popover";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiPopoverContent> & {
    appearance?: "default" | "brand";
    size?: "small" | "medium" | "large";
    children?: Snippet;
  };

  let {
    appearance = "default",
    size = "medium",
    children,
    ...rest
  }: Props = $props();
</script>

<UiPopoverContent
  {...rest}
  data-fluent="teaching-popover-surface"
  data-appearance={appearance}
  data-size={size}
>
  {#if children}
    {@render children()}
  {/if}
</UiPopoverContent>
