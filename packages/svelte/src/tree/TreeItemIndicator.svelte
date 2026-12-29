<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { TreeItemIndicator as UiTreeItemIndicator } from "@ui-sdk/svelte/tree";

  interface Props extends ComponentProps<typeof UiTreeItemIndicator> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<UiTreeItemIndicator
  {...rest}
  data-fluent="tree-item-indicator"
  class={className ? `fluent-tree-item-indicator ${className}` : "fluent-tree-item-indicator"}
/>
