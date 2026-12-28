<script lang="ts">
  import { CalendarMonthSelect as UiCalendarMonthSelect } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarMonthSelectProps = ComponentProps<typeof UiCalendarMonthSelect>;

  let { ...rest }: CalendarMonthSelectProps = $props();
</script>

<UiCalendarMonthSelect data-fluent="calendar-month-select" {...rest} />
