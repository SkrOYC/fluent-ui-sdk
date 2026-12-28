<script lang="ts">
  import { ComboboxSelectAll as UiComboboxSelectAll } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxSelectAll> = $props();
</script>

<UiComboboxSelectAll {...props} data-fluent="combobox-select-all" />
