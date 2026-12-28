<script lang="ts">
  import { ComboboxLabel as UiComboboxLabel } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxLabel> = $props();
</script>

<UiComboboxLabel {...props} data-fluent="combobox-label" />
