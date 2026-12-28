<script lang="ts">
  import { ToolbarInput as UiToolbarInput } from "@ui-sdk/svelte/toolbar";
  import type { ComponentProps } from "svelte";

  let { class: className, ...rest }: ComponentProps<typeof UiToolbarInput> = $props();
</script>

<UiToolbarInput
  data-fluent="toolbar-input"
  class={className ? `fluent-toolbar-input ${className}` : "fluent-toolbar-input"}
  {...rest}
/>
