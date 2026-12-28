<script lang="ts">
  import { CalendarDay as UiCalendarDay } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarDayProps = ComponentProps<typeof UiCalendarDay>;

  let { ...rest }: CalendarDayProps = $props();
</script>

<UiCalendarDay data-fluent="calendar-day" {...rest} />
