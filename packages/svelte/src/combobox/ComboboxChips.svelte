<script lang="ts">
  import { ComboboxChips as UiComboboxChips } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxChips> = $props();
</script>

<UiComboboxChips {...props} data-fluent="combobox-chips" />
