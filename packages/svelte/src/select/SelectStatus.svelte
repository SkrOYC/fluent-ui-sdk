<script lang="ts">
  import { SelectStatus as UiSelectStatus } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectStatus> = $props();
</script>

<UiSelectStatus {...props} data-fluent="select-status" />
