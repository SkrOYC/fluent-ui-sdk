<script lang="ts">
  import { ToastDescription as UiToastDescription } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiToastDescription> = $props();
</script>

<UiToastDescription {...props} data-fluent="toast-description" />
