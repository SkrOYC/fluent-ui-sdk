<script lang="ts">
  import { ComboboxItem as UiComboboxItem } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxItem> = $props();
</script>

<UiComboboxItem {...props} data-fluent="combobox-item" />
