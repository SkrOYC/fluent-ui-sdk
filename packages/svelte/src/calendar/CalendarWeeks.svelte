<script lang="ts">
  import { CalendarWeeks as UiCalendarWeeks } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarWeeksProps = ComponentProps<typeof UiCalendarWeeks>;

  let { ...rest }: CalendarWeeksProps = $props();
</script>

<UiCalendarWeeks data-fluent="calendar-weeks" {...rest} />
