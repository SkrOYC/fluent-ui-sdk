<script lang="ts">
  import { SelectItem as UiDropdownOption } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownOption> = $props();
</script>

<UiDropdownOption {...props} data-fluent="dropdown-option" />
