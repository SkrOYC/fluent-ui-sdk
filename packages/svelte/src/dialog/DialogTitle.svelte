<script lang="ts">
  import { DialogTitle as UiDialogTitle } from "@ui-sdk/svelte/dialog";
  import type { ComponentProps } from "svelte";

  export type DialogTitleProps = ComponentProps<typeof UiDialogTitle>;

  let { ...rest }: DialogTitleProps = $props();
</script>

<UiDialogTitle data-fluent="dialog-title" {...rest} />
