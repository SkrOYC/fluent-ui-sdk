<script lang="ts">
  import { Accordion as UiAccordion } from "@ui-sdk/svelte/accordion";
  import type { ComponentProps } from "svelte";

  type Props = ComponentProps<typeof UiAccordion> & {
    size?: "small" | "medium" | "large" | "extra-large";
    expandIconPosition?: "start" | "end";
  };

  let {
    value = $bindable(),
    size = "medium",
    expandIconPosition = "start",
    ...rest
  }: Props = $props();
</script>

<UiAccordion
  bind:value
  {...rest}
  data-fluent="accordion"
  data-size={size}
  data-expand-icon-position={expandIconPosition}
/>
