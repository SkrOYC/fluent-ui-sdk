<script lang="ts">
  import { TimeInputSegment as UiTimeInputSegment } from "@ui-sdk/svelte/time-input";
  import type { ComponentProps } from "svelte";

  let props: ComponentProps<typeof UiTimeInputSegment> = $props();
</script>

<UiTimeInputSegment data-fluent="time-picker-segment" {...props} />
