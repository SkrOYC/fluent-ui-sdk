<script lang="ts">
  import { SelectArrow as UiSelectArrow } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectArrow> = $props();
</script>

<UiSelectArrow {...props} data-fluent="select-arrow" />
