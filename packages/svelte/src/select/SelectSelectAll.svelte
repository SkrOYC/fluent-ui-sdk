<script lang="ts">
  import { SelectSelectAll as UiSelectSelectAll } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectSelectAll> = $props();
</script>

<UiSelectSelectAll {...props} data-fluent="select-select-all" />
