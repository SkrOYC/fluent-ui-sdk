<script lang="ts">
  import { ComboboxStatus as UiComboboxStatus } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxStatus> = $props();
</script>

<UiComboboxStatus {...props} data-fluent="combobox-status" />
