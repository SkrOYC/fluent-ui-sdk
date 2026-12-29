<script lang="ts">
  import {
    Drawer,
    DrawerBackdrop,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerHandle,
    DrawerTitle,
    DrawerTrigger,
  } from "../src/drawer/index.js";
  import { Link } from "../src/link/index.js";
  import { ColorSwatch, SwatchPicker, SwatchPickerGroup } from "../src/swatch-picker/index.js";
  import { Tree, TreeItem, TreeItemLabel } from "../src/tree/index.js";

  let { onDisabledClick }: { onDisabledClick?: () => void } = $props();
</script>

<Link href="https://example.invalid/svelte" disabled onclick={onDisabledClick}>
  Disabled Svelte Link
</Link>

<Drawer type="inline" position="end">
  <DrawerTrigger>Toggle Inline</DrawerTrigger>
  <DrawerBackdrop />
  <DrawerHandle />
  <DrawerContent size="medium" separator>
    <DrawerTitle>Svelte Inline</DrawerTitle>
    <DrawerDescription>Inline body</DrawerDescription>
    <DrawerClose>Dismiss</DrawerClose>
  </DrawerContent>
</Drawer>

<Tree aria-label="Svelte Tree">
  <TreeItem value="root">
    <TreeItemLabel>Root</TreeItemLabel>
  </TreeItem>
</Tree>

<SwatchPicker aria-label="Svelte Swatches">
  <SwatchPickerGroup>
    <ColorSwatch value="#0f6cbd" aria-label="Blue" />
  </SwatchPickerGroup>
</SwatchPicker>
