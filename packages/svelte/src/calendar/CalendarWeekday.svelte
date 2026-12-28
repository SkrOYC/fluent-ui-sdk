<script lang="ts">
  import { CalendarWeekday as UiCalendarWeekday } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarWeekdayProps = ComponentProps<typeof UiCalendarWeekday>;

  let { ...rest }: CalendarWeekdayProps = $props();
</script>

<UiCalendarWeekday data-fluent="calendar-weekday" {...rest} />
