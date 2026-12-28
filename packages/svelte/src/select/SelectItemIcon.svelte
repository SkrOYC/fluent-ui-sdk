<script lang="ts">
  import { SelectItemIcon as UiSelectItemIcon } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectItemIcon> = $props();
</script>

<UiSelectItemIcon {...props} data-fluent="select-item-icon" />
