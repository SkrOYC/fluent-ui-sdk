<script lang="ts">
  import { DatePickerHint as UiDatePickerHint } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerHintProps = ComponentProps<typeof UiDatePickerHint>;

  let { ...rest }: DatePickerHintProps = $props();
</script>

<UiDatePickerHint data-fluent="date-picker-hint" {...rest} />
