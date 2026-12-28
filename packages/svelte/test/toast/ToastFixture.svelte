<script lang="ts">
  import Toast from "../../src/../src/toast/Toast.svelte";
  import ToastAction from "../../src/../src/toast/ToastAction.svelte";
  import ToastClose from "../../src/../src/toast/ToastClose.svelte";
  import ToastDescription from "../../src/../src/toast/ToastDescription.svelte";
  import ToastRegion from "../../src/../src/toast/ToastRegion.svelte";
  import ToastTitle from "../../src/../src/toast/ToastTitle.svelte";
  import type { ToastContent, Toaster } from "@ui-sdk/svelte/toast";

  let {
    toaster,
    onUndo,
  }: {
    toaster: Toaster<ToastContent>;
    onUndo: () => void;
  } = $props();
</script>

<ToastRegion {toaster} side="bottom" align="end" aria-label="Notifications">
  {#snippet children(t)}
    <Toast appearance="inverted" intent="success">
      <ToastTitle>{t.title}</ToastTitle>
      <ToastDescription>{t.description}</ToastDescription>
      <ToastAction dismiss={false} onAction={onUndo}>Undo</ToastAction>
      <ToastClose>Dismiss</ToastClose>
    </Toast>
  {/snippet}
</ToastRegion>
