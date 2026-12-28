<script lang="ts">
  import { ComboboxValueIcon as UiComboboxValueIcon } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxValueIcon> = $props();
</script>

<UiComboboxValueIcon {...props} data-fluent="combobox-value-icon" />
