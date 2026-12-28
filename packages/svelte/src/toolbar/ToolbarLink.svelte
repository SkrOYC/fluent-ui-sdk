<script lang="ts">
  import { ToolbarLink as UiToolbarLink } from "@ui-sdk/svelte/toolbar";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiToolbarLink> = $props();
</script>

<UiToolbarLink
  data-fluent="toolbar-link"
  class={className ? `fluent-toolbar-link ${className}` : "fluent-toolbar-link"}
  {...rest}
/>
