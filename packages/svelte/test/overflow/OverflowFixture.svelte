<script lang="ts">
  import {
    Overflow,
    OverflowDivider,
    OverflowItem,
    OverflowMenuTrigger,
  } from "../../src/../src/overflow/index.js";
</script>

<Overflow label="Actions overflow" defaultOverflowingIds={["export"]}>
  <OverflowItem value="copy" priority={1}>Copy</OverflowItem>
  <OverflowItem value="export" priority={2}>Export</OverflowItem>
  <OverflowDivider value="div-1" groupId="primary" />
  <OverflowItem value="save" pinned>Save</OverflowItem>
  <OverflowMenuTrigger>More</OverflowMenuTrigger>
</Overflow>
