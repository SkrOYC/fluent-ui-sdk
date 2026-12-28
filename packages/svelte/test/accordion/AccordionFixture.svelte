<script lang="ts">
  import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
  } from "../../src/../src/accordion/index.js";

  let value = $state<string[]>(["item-1"]);
</script>

<Accordion bind:value collapsible size="large" expandIconPosition="end">
  <AccordionItem value="item-1">
    <AccordionHeader>
      <AccordionTrigger>General</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>General settings content</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionHeader>
      <AccordionTrigger>Security</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>Security settings content</AccordionPanel>
  </AccordionItem>
</Accordion>
<output data-testid="open-items">{value.join(",")}</output>
