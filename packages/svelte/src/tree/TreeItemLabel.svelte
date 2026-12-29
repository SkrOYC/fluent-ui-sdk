<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { TreeItemLabel as UiTreeItemLabel } from "@ui-sdk/svelte/tree";

  interface Props extends ComponentProps<typeof UiTreeItemLabel> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<UiTreeItemLabel
  {...rest}
  data-fluent="tree-item-label"
  class={className ? `fluent-tree-item-label ${className}` : "fluent-tree-item-label"}
/>
