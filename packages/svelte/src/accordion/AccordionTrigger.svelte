<script lang="ts">
  import { AccordionTrigger as UiAccordionTrigger } from "@ui-sdk/svelte/accordion";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiAccordionTrigger> = $props();
</script>

<UiAccordionTrigger {...props} data-fluent="accordion-trigger" />
