<script lang="ts">
  import { SelectClear as UiDropdownClear } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownClear> = $props();
</script>

<UiDropdownClear {...props} data-fluent="dropdown-clear" />
