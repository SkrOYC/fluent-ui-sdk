<script lang="ts">
  import { ComboboxGroup as UiComboboxGroup } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxGroup> = $props();
</script>

<UiComboboxGroup {...props} data-fluent="combobox-group" />
