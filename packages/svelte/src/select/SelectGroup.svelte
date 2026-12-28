<script lang="ts">
  import { SelectGroup as UiSelectGroup } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectGroup> = $props();
</script>

<UiSelectGroup {...props} data-fluent="select-group" />
