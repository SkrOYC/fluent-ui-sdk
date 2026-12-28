<script lang="ts">
  import { Calendar as UiCalendar } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarProps = ComponentProps<typeof UiCalendar>;

  let { ...rest }: CalendarProps = $props();
</script>

<UiCalendar data-fluent="calendar" {...rest} />
