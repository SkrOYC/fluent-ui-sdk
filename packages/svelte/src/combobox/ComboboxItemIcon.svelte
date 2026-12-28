<script lang="ts">
  import { ComboboxItemIcon as UiComboboxItemIcon } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxItemIcon> = $props();
</script>

<UiComboboxItemIcon {...props} data-fluent="combobox-item-icon" />
