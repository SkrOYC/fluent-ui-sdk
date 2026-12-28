<script lang="ts">
  import { DialogBackdrop as UiDialogBackdrop } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogBackdropProps = ComponentProps<typeof UiDialogBackdrop>;

  let { ...rest }: DialogBackdropProps = $props();
</script>

<UiDialogBackdrop data-fluent="dialog-backdrop" {...rest} />
