<script lang="ts">
  import { ComboboxItemIndicator as UiComboboxItemIndicator } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxItemIndicator> = $props();
</script>

<UiComboboxItemIndicator {...props} data-fluent="combobox-item-indicator" />
