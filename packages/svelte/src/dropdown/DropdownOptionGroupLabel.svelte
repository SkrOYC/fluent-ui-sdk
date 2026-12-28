<script lang="ts">
  import { SelectGroupLabel as UiDropdownOptionGroupLabel } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownOptionGroupLabel> = $props();
</script>

<UiDropdownOptionGroupLabel {...props} data-fluent="dropdown-option-group-label" />
