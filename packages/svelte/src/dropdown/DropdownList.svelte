<script lang="ts">
  import { SelectList as UiDropdownList } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownList> = $props();
</script>

<UiDropdownList {...props} data-fluent="dropdown-list" />
