<script lang="ts">
  import { CalendarWeekdays as UiCalendarWeekdays } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarWeekdaysProps = ComponentProps<typeof UiCalendarWeekdays>;

  let { ...rest }: CalendarWeekdaysProps = $props();
</script>

<UiCalendarWeekdays data-fluent="calendar-weekdays" {...rest} />
