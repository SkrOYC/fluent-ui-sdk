<script lang="ts">
  import { SelectContent as UiSelectContent } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectContent> = $props();
</script>

<UiSelectContent {...props} data-fluent="select-content" />
