<script lang="ts">
  import { SelectValue as UiDropdownValue } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownValue> = $props();
</script>

<UiDropdownValue {...props} data-fluent="dropdown-value" />
