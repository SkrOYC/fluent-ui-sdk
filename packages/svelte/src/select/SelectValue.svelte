<script lang="ts">
  import { SelectValue as UiSelectValue } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectValue> = $props();
</script>

<UiSelectValue {...props} data-fluent="select-value" />
