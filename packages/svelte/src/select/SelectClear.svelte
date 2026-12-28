<script lang="ts">
  import { SelectClear as UiSelectClear } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectClear> = $props();
</script>

<UiSelectClear {...props} data-fluent="select-clear" />
