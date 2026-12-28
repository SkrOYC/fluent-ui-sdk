<script lang="ts">
  import {
    Drawer,
    DrawerBackdrop,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerTitle,
    DrawerTrigger,
  } from "../../src/../src/drawer/index.js";

  let open = $state(false);
</script>

<span data-testid="state">{open ? "open" : "closed"}</span>
<Drawer bind:open type="overlay" position="end">
  <DrawerTrigger>Open drawer</DrawerTrigger>
  <DrawerBackdrop />
  <DrawerContent size="medium" separator>
    <DrawerTitle>Details</DrawerTitle>
    <DrawerDescription>Inspect item properties.</DrawerDescription>
    <DrawerClose>Close</DrawerClose>
  </DrawerContent>
</Drawer>
