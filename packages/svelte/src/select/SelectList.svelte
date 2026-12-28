<script lang="ts">
  import { SelectList as UiSelectList } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectList> = $props();
</script>

<UiSelectList {...props} data-fluent="select-list" />
