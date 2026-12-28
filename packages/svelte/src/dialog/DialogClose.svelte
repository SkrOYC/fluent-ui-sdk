<script lang="ts">
  import { DialogClose as UiDialogClose } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogCloseProps = ComponentProps<typeof UiDialogClose>;

  let { ...rest }: DialogCloseProps = $props();
</script>

<UiDialogClose data-fluent="dialog-close" {...rest} />
