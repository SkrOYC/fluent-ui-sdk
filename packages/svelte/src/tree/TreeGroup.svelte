<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { TreeGroup as UiTreeGroup } from "@ui-sdk/svelte/tree";

  interface Props extends ComponentProps<typeof UiTreeGroup> {
    class?: string;
  }

  let { class: className = "", ...rest }: Props = $props();
</script>

<UiTreeGroup
  {...rest}
  data-fluent="tree-group"
  class={className ? `fluent-tree-group ${className}` : "fluent-tree-group"}
/>
