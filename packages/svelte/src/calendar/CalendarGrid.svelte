<script lang="ts">
  import { CalendarGrid as UiCalendarGrid } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarGridProps = ComponentProps<typeof UiCalendarGrid>;

  let { ...rest }: CalendarGridProps = $props();
</script>

<UiCalendarGrid data-fluent="calendar-grid" {...rest} />
