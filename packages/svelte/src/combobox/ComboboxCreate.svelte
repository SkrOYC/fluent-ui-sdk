<script lang="ts">
  import { ComboboxCreate as UiComboboxCreate } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxCreate> = $props();
</script>

<UiComboboxCreate {...props} data-fluent="combobox-create" />
