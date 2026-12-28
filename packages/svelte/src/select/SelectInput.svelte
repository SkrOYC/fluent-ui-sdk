<script lang="ts">
  import { SelectInput as UiSelectInput } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiSelectInput> = $props();
</script>

<UiSelectInput {...props} data-fluent="select-input" />
