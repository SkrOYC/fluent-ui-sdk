<script lang="ts">
  import { SelectGroupLabel as UiSelectGroupLabel } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectGroupLabel> = $props();
</script>

<UiSelectGroupLabel {...props} data-fluent="select-group-label" />
