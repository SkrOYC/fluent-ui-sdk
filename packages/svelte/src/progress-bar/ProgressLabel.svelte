<script lang="ts">
  import { ProgressLabel as UiProgressLabel } from "@ui-sdk/svelte/progress";
  import type { ComponentProps } from "svelte";

  export type ProgressLabelProps = ComponentProps<typeof UiProgressLabel>;

  let { ...rest }: ProgressLabelProps = $props();
</script>

<UiProgressLabel data-fluent="progress-bar-label" {...rest} />
