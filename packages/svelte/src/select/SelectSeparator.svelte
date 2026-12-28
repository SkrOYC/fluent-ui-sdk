<script lang="ts">
  import { SelectSeparator as UiSelectSeparator } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectSeparator> = $props();
</script>

<UiSelectSeparator {...props} data-fluent="select-separator" />
