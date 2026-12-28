<script lang="ts">
  import {
    TeachingPopover,
    TeachingPopoverArrow,
    TeachingPopoverBody,
    TeachingPopoverClose,
    TeachingPopoverFooter,
    TeachingPopoverHeader,
    TeachingPopoverSurface,
    TeachingPopoverTitle,
    TeachingPopoverTrigger,
    type TeachingPopoverAppearance,
    type TeachingPopoverFooterLayout,
    type TeachingPopoverSize,
  } from "../../src/../src/teaching-popover/index.js";

  type Props = {
    appearance?: TeachingPopoverAppearance;
    size?: TeachingPopoverSize;
    footerLayout?: TeachingPopoverFooterLayout;
  };

  let {
    appearance = "brand",
    size = "large",
    footerLayout = "horizontal",
  }: Props = $props();
</script>

<TeachingPopover>
  <TeachingPopoverTrigger>Learn more</TeachingPopoverTrigger>
  <TeachingPopoverSurface {appearance} {size}>
    <TeachingPopoverArrow />
    <TeachingPopoverHeader>Tip 1 of 3</TeachingPopoverHeader>
    <TeachingPopoverTitle>New keyboard shortcuts</TeachingPopoverTitle>
    <TeachingPopoverBody>
      Press Ctrl+K anywhere to jump to commands.
    </TeachingPopoverBody>
    <TeachingPopoverFooter layout={footerLayout}>
      <TeachingPopoverClose>Got it</TeachingPopoverClose>
    </TeachingPopoverFooter>
  </TeachingPopoverSurface>
</TeachingPopover>
