<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { Tree as UiTree } from "@ui-sdk/svelte/tree";

  type TreeSize = "small" | "medium";
  type TreeAppearance = "subtle" | "subtle-alpha" | "transparent";

  interface Props extends ComponentProps<typeof UiTree> {
    size?: TreeSize;
    appearance?: TreeAppearance;
    class?: string;
  }

  let { size = "medium", appearance = "subtle", class: className = "", ...rest }: Props = $props();
</script>

<UiTree
  {...rest}
  data-fluent="tree"
  data-size={size}
  data-appearance={appearance}
  class={className ? `fluent-tree ${className}` : "fluent-tree"}
/>
