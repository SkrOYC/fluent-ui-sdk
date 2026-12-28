<script lang="ts">
  import { TabsTab as UiTabsTab } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiTabsTab> = $props();
</script>

<UiTabsTab {...props} data-fluent="tabs-tab" />
