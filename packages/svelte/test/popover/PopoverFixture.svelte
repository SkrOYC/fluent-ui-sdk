<script lang="ts">
  import {
    Popover,
    PopoverArrow,
    PopoverClose,
    PopoverContent,
    PopoverDescription,
    PopoverTitle,
    PopoverTrigger,
  } from "../../src/../src/popover/index.js";

  let {
    appearance = "default",
    size = "medium",
    defaultOpen = false,
  }: {
    appearance?: "default" | "brand" | "inverted";
    size?: "small" | "medium" | "large";
    defaultOpen?: boolean;
  } = $props();
</script>

<Popover {defaultOpen}>
  <PopoverTrigger>Open popover</PopoverTrigger>
  <PopoverContent {appearance} {size}>
    <PopoverArrow />
    <PopoverTitle>Quick info</PopoverTitle>
    <PopoverDescription>Details about this setting.</PopoverDescription>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>
