<script lang="ts">
  import { CalendarHeading as UiCalendarHeading } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarHeadingProps = ComponentProps<typeof UiCalendarHeading>;

  let { ...rest }: CalendarHeadingProps = $props();
</script>

<UiCalendarHeading data-fluent="calendar-heading" {...rest} />
