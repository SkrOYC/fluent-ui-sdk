<script lang="ts">
  import { SelectGroup as UiDropdownOptionGroup } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownOptionGroup> = $props();
</script>

<UiDropdownOptionGroup {...props} data-fluent="dropdown-option-group" />
