<script lang="ts">
  import { ComboboxContent as UiComboboxContent } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiComboboxContent> = $props();
</script>

<UiComboboxContent {...props} data-fluent="combobox-content" />
