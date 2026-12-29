<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { TreeItem as UiTreeItem } from "@ui-sdk/svelte/tree";

  interface Props extends ComponentProps<typeof UiTreeItem> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<UiTreeItem
  {...rest}
  data-fluent="tree-item"
  class={className ? `fluent-tree-item ${className}` : "fluent-tree-item"}
/>
