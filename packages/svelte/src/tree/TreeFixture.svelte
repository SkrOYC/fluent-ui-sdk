<script lang="ts">
  import Tree from "./Tree.svelte";
  import TreeItem from "./TreeItem.svelte";
  import TreeItemLabel from "./TreeItemLabel.svelte";
  import TreeItemIndicator from "./TreeItemIndicator.svelte";
  import TreeGroup from "./TreeGroup.svelte";

  interface Props {
    label?: string;
    size?: "small" | "medium";
    appearance?: "subtle" | "subtle-alpha" | "transparent";
  }

  let { label = "Workspace files", size = "small", appearance = "subtle-alpha" }: Props = $props();
</script>

<Tree aria-label={label} {size} {appearance}>
  <TreeItem value="src">
    <TreeItemIndicator />
    <TreeItemLabel>src</TreeItemLabel>
    <TreeGroup>
      <TreeItem value="src/index.ts">
        <TreeItemLabel>index.ts</TreeItemLabel>
      </TreeItem>
    </TreeGroup>
  </TreeItem>
  <TreeItem value="readme">
    <TreeItemLabel>README.md</TreeItemLabel>
  </TreeItem>
</Tree>
