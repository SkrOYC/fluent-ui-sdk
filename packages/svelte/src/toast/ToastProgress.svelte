<script lang="ts">
  import { ToastProgress as UiToastProgress } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiToastProgress> = $props();
</script>

<UiToastProgress {...props} data-fluent="toast-progress" />
