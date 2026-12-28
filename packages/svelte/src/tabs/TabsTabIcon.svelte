<script lang="ts">
  import { TabsTabIcon as UiTabsTabIcon } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiTabsTabIcon> = $props();
</script>

<UiTabsTabIcon {...props} data-fluent="tabs-tab-icon" />
