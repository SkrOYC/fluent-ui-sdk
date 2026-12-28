<script lang="ts">
  import { SelectItem as UiSelectItem } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectItem> = $props();
</script>

<UiSelectItem {...props} data-fluent="select-item" />
