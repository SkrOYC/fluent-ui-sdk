<script lang="ts">
  import { DialogDescription as UiDialogDescription } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogDescriptionProps = ComponentProps<typeof UiDialogDescription>;

  let { ...rest }: DialogDescriptionProps = $props();
</script>

<UiDialogDescription data-fluent="dialog-description" {...rest} />
