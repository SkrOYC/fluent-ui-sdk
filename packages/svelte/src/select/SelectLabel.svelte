<script lang="ts">
  import { SelectLabel as UiSelectLabel } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectLabel> = $props();
</script>

<UiSelectLabel {...props} data-fluent="select-label" />
