<script lang="ts">
  import { ProgressTrack as UiProgressTrack } from "@ui-sdk/svelte/progress";
  import type { ComponentProps } from "svelte";

  export type ProgressTrackProps = ComponentProps<typeof UiProgressTrack>;

  let { ...rest }: ProgressTrackProps = $props();
</script>

<UiProgressTrack data-fluent="progress-bar-track" {...rest} />
