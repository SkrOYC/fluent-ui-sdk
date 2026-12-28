<script lang="ts">
  import { ComboboxTrigger as UiComboboxTrigger } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxTrigger> = $props();
</script>

<UiComboboxTrigger {...props} data-fluent="combobox-trigger" />
