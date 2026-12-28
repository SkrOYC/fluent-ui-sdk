<script lang="ts">
  import { SelectLabel as UiDropdownLabel } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownLabel> = $props();
</script>

<UiDropdownLabel {...props} data-fluent="dropdown-label" />
