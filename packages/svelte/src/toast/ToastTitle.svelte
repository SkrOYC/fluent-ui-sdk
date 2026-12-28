<script lang="ts">
  import { ToastTitle as UiToastTitle } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiToastTitle> = $props();
</script>

<UiToastTitle {...props} data-fluent="toast-title" />
