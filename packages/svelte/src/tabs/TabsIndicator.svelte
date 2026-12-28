<script lang="ts">
  import { TabsIndicator as UiTabsIndicator } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiTabsIndicator> = $props();
</script>

<UiTabsIndicator {...props} data-fluent="tabs-indicator" />
