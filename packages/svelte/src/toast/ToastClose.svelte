<script lang="ts">
  import { ToastClose as UiToastClose } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiToastClose> = $props();
</script>

<UiToastClose {...props} data-fluent="toast-close" />
