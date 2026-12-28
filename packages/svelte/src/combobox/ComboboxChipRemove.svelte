<script lang="ts">
  import { ComboboxChipRemove as UiComboboxChipRemove } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxChipRemove> = $props();
</script>

<UiComboboxChipRemove {...props} data-fluent="combobox-chip-remove" />
