<script lang="ts">
  import { ToolbarGroup as UiToolbarGroup } from "@ui-sdk/svelte/toolbar";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiToolbarGroup> = $props();
</script>

<UiToolbarGroup
  data-fluent="toolbar-group"
  class={className ? `fluent-toolbar-group ${className}` : "fluent-toolbar-group"}
  {...rest}
/>
