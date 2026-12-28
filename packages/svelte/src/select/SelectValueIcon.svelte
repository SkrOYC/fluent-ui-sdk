<script lang="ts">
  import { SelectValueIcon as UiSelectValueIcon } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectValueIcon> = $props();
</script>

<UiSelectValueIcon {...props} data-fluent="select-value-icon" />
