<script lang="ts">
  import { SelectEmpty as UiDropdownEmpty } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiDropdownEmpty> = $props();
</script>

<UiDropdownEmpty {...props} data-fluent="dropdown-empty" />
