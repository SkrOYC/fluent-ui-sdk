<script lang="ts">
  import { ComboboxEmpty as UiComboboxEmpty } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxEmpty> = $props();
</script>

<UiComboboxEmpty {...props} data-fluent="combobox-empty" />
