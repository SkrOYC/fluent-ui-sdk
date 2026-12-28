<script lang="ts">
  import { DatePickerInput as UiDatePickerInput } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerInputProps = ComponentProps<typeof UiDatePickerInput>;

  let { ...rest }: DatePickerInputProps = $props();
</script>

<UiDatePickerInput data-fluent="date-picker-input" {...rest} />
