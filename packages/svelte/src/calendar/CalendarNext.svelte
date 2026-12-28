<script lang="ts">
  import { CalendarNext as UiCalendarNext } from "@ui-sdk/svelte/calendar";
  import type { ComponentProps } from "svelte";

  export type CalendarNextProps = ComponentProps<typeof UiCalendarNext>;

  let { ...rest }: CalendarNextProps = $props();
</script>

<UiCalendarNext data-fluent="calendar-next" {...rest} />
