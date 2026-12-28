<script lang="ts">
  import Tree from "../../src/../src/tree/Tree.svelte";
  import TreeItem from "../../src/../src/tree/TreeItem.svelte";
  import TreeItemLabel from "../../src/../src/tree/TreeItemLabel.svelte";
  import TreeItemIndicator from "../../src/../src/tree/TreeItemIndicator.svelte";
  import TreeGroup from "../../src/../src/tree/TreeGroup.svelte";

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
