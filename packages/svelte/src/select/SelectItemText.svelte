<script lang="ts">
  import { SelectItemText as UiSelectItemText } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectItemText> = $props();
</script>

<UiSelectItemText {...props} data-fluent="select-item-text" />
