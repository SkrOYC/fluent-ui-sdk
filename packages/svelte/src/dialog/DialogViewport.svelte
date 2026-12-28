<script lang="ts">
  import { DialogViewport as UiDialogViewport } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogViewportProps = ComponentProps<typeof UiDialogViewport>;

  let { ...rest }: DialogViewportProps = $props();
</script>

<UiDialogViewport data-fluent="dialog-viewport" {...rest} />
