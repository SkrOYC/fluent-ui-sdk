<script lang="ts">
  import { ComboboxList as UiComboboxList } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxList> = $props();
</script>

<UiComboboxList {...props} data-fluent="combobox-list" />
