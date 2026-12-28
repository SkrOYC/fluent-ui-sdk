<script lang="ts">
  import { ComboboxArrow as UiComboboxArrow } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxArrow> = $props();
</script>

<UiComboboxArrow {...props} data-fluent="combobox-arrow" />
