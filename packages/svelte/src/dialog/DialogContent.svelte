<script lang="ts">
  import { DialogContent as UiDialogContent } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogContentProps = ComponentProps<typeof UiDialogContent>;

  let { ...rest }: DialogContentProps = $props();
</script>

<UiDialogContent data-fluent="dialog-content" {...rest} />
