<script lang="ts">
  import { AccordionPanel as UiAccordionPanel } from "@ui-sdk/svelte/accordion";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiAccordionPanel> = $props();
</script>

<UiAccordionPanel {...props} data-fluent="accordion-panel" />
