<script lang="ts">
  import { AccordionHeader as UiAccordionHeader } from "@ui-sdk/svelte/accordion";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiAccordionHeader> & {
    size?: "small" | "medium" | "large" | "extra-large";
    expandIconPosition?: "start" | "end";
  };

  let { size, expandIconPosition, ...rest }: Props = $props();
</script>

<UiAccordionHeader
  {...rest}
  data-fluent="accordion-header"
  data-size={size}
  data-expand-icon-position={expandIconPosition}
/>
