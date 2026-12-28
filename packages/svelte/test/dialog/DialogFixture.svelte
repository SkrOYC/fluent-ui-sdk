<script lang="ts">
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
  } from "../../src/../src/dialog/index.js";

  let open = $state(false);
</script>

<span data-testid="state">{open ? "open" : "closed"}</span>
<Dialog bind:open modalType="modal">
  <DialogTrigger>Open dialog</DialogTrigger>
  <DialogBackdrop />
  <DialogContent>
    <DialogTitle>Delete item</DialogTitle>
    <DialogDescription>This action cannot be undone.</DialogDescription>
    <DialogClose>Close</DialogClose>
  </DialogContent>
</Dialog>
