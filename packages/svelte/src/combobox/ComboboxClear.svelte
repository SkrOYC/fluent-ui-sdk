<script lang="ts">
  import { ComboboxClear as UiComboboxClear } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxClear> = $props();
</script>

<UiComboboxClear {...props} data-fluent="combobox-clear" />
