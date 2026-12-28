<script lang="ts">
  import { SelectItemIndicator as UiSelectItemIndicator } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectItemIndicator> = $props();
</script>

<UiSelectItemIndicator {...props} data-fluent="select-item-indicator" />
