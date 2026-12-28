<script lang="ts">
  import { SelectScrollUpArrow as UiSelectScrollUpArrow } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectScrollUpArrow> = $props();
</script>

<UiSelectScrollUpArrow {...props} data-fluent="select-scroll-up-arrow" />
