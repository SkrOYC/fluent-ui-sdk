<script lang="ts">
  import Toast from "./Toast.svelte";
  import ToastAction from "./ToastAction.svelte";
  import ToastClose from "./ToastClose.svelte";
  import ToastDescription from "./ToastDescription.svelte";
  import ToastRegion from "./ToastRegion.svelte";
  import ToastTitle from "./ToastTitle.svelte";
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
