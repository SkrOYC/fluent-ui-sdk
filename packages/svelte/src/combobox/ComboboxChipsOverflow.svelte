<script lang="ts">
  import { ComboboxChipsOverflow as UiComboboxChipsOverflow } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxChipsOverflow> = $props();
</script>

<UiComboboxChipsOverflow {...props} data-fluent="combobox-chips-overflow" />
