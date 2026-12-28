<script lang="ts">
  import { CalendarPrevious as UiCalendarPrevious } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarPreviousProps = ComponentProps<typeof UiCalendarPrevious>;

  let { ...rest }: CalendarPreviousProps = $props();
</script>

<UiCalendarPrevious data-fluent="calendar-previous" {...rest} />
