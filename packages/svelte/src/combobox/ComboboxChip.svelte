<script lang="ts">
  import { ComboboxChip as UiComboboxChip } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxChip> = $props();
</script>

<UiComboboxChip {...props} data-fluent="combobox-chip" />
