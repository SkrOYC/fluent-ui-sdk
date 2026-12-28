<script lang="ts">
  import { ToolbarSeparator as UiToolbarSeparator } from "@ui-sdk/svelte/toolbar";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiToolbarSeparator> = $props();
</script>

<UiToolbarSeparator
  data-fluent="toolbar-divider"
  class={className ? `fluent-toolbar-divider ${className}` : "fluent-toolbar-divider"}
  {...rest}
/>
