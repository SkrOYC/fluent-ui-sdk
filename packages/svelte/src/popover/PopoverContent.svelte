<script lang="ts">
  import { PopoverContent as UiPopoverContent } from "@ui-sdk/svelte/popover";
  import type { ComponentProps, Snippet } from "svelte";

  type Props = ComponentProps<typeof UiPopoverContent> & {
    appearance?: "default" | "brand" | "inverted";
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
  data-fluent="popover-content"
  data-appearance={appearance}
  data-size={size}
>
  {#if children}
    {@render children()}
  {/if}
</UiPopoverContent>
