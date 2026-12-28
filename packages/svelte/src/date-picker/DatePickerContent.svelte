<script lang="ts">
  import { DatePickerContent as UiDatePickerContent } from "@ui-sdk/svelte/date-picker";
  import type { ComponentProps } from "svelte";

  export type DatePickerContentProps = ComponentProps<typeof UiDatePickerContent>;

  let { ...rest }: DatePickerContentProps = $props();
</script>

<UiDatePickerContent data-fluent="date-picker-content" {...rest} />
