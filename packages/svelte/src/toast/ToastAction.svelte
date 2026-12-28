<script lang="ts">
  import { ToastAction as UiToastAction } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiToastAction> = $props();
</script>

<UiToastAction {...props} data-fluent="toast-action" />
