<script lang="ts">
  import { SelectItemIndicator as UiDropdownOptionIndicator } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownOptionIndicator> = $props();
</script>

<UiDropdownOptionIndicator {...props} data-fluent="dropdown-option-indicator" />
