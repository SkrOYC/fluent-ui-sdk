<script lang="ts">
  import { DatePickerClear as UiDatePickerClear } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerClearProps = ComponentProps<typeof UiDatePickerClear>;

  let { ...rest }: DatePickerClearProps = $props();
</script>

<UiDatePickerClear data-fluent="date-picker-clear" {...rest} />
