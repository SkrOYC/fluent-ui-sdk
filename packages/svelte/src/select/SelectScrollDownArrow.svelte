<script lang="ts">
  import { SelectScrollDownArrow as UiSelectScrollDownArrow } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectScrollDownArrow> = $props();
</script>

<UiSelectScrollDownArrow {...props} data-fluent="select-scroll-down-arrow" />
