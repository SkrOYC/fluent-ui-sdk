<script lang="ts">
  import { ToastRegion as UiToastRegion, type ToastRegionProps } from "@ui-sdk/svelte/toast";

  let props: ToastRegionProps = $props();
</script>

<UiToastRegion {...props} data-fluent="toast-region" />
