<script lang="ts">
  import { CalendarYearSelect as UiCalendarYearSelect } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarYearSelectProps = ComponentProps<typeof UiCalendarYearSelect>;

  let { ...rest }: CalendarYearSelectProps = $props();
</script>

<UiCalendarYearSelect data-fluent="calendar-year-select" {...rest} />
