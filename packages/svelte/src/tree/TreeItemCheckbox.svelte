<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { TreeItemCheckbox as UiTreeItemCheckbox } from "@ui-sdk/svelte/tree";

  interface Props extends ComponentProps<typeof UiTreeItemCheckbox> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<UiTreeItemCheckbox
  {...rest}
  data-fluent="tree-item-checkbox"
  class={className ? `fluent-tree-item-checkbox ${className}` : "fluent-tree-item-checkbox"}
/>
