<script lang="ts">
  import { SelectEmpty as UiSelectEmpty } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectEmpty> = $props();
</script>

<UiSelectEmpty {...props} data-fluent="select-empty" />
