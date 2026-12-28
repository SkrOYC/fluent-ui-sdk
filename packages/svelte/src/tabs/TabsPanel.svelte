<script lang="ts">
  import { TabsPanel as UiTabsPanel } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiTabsPanel> = $props();
</script>

<UiTabsPanel {...props} data-fluent="tabs-panel" />
