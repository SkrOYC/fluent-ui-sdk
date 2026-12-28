<script lang="ts">
  import { ComboboxSeparator as UiComboboxSeparator } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxSeparator> = $props();
</script>

<UiComboboxSeparator {...props} data-fluent="combobox-separator" />
