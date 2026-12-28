<script lang="ts">
  import { DatePickerTrigger as UiDatePickerTrigger } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerTriggerProps = ComponentProps<typeof UiDatePickerTrigger>;

  let { ...rest }: DatePickerTriggerProps = $props();
</script>

<UiDatePickerTrigger data-fluent="date-picker-trigger" {...rest} />
