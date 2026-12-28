<script lang="ts">
  import { SelectSeparator as UiDropdownSeparator } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownSeparator> = $props();
</script>

<UiDropdownSeparator {...props} data-fluent="dropdown-separator" />
