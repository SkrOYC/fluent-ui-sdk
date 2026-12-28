<script lang="ts">
  import { AccordionItem as UiAccordionItem } from "@ui-sdk/svelte/accordion";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiAccordionItem> = $props();
</script>

<UiAccordionItem {...props} data-fluent="accordion-item" />
