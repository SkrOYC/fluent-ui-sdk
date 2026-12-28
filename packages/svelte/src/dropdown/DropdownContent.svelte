<script lang="ts">
  import { SelectContent as UiDropdownContent } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownContent> = $props();
</script>

<UiDropdownContent {...props} data-fluent="dropdown-content" />
