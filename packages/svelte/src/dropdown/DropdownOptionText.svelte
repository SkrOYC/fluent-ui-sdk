<script lang="ts">
  import { SelectItemText as UiDropdownOptionText } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownOptionText> = $props();
</script>

<UiDropdownOptionText {...props} data-fluent="dropdown-option-text" />
