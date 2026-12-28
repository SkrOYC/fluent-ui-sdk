<script lang="ts">
  import { PopoverArrow as UiPopoverArrow } from "@ui-sdk/svelte/popover";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiPopoverArrow>;

  let props: Props = $props();
</script>

<UiPopoverArrow {...props} data-fluent="teaching-popover-arrow" />
