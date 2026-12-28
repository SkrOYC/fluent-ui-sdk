<script lang="ts">
  import { ComboboxItemText as UiComboboxItemText } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxItemText> = $props();
</script>

<UiComboboxItemText {...props} data-fluent="combobox-item-text" />
