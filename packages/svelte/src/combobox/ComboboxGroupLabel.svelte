<script lang="ts">
  import { ComboboxGroupLabel as UiComboboxGroupLabel } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxGroupLabel> = $props();
</script>

<UiComboboxGroupLabel {...props} data-fluent="combobox-group-label" />
