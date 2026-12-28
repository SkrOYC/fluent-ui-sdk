<script lang="ts">
  import { ProgressIndicator as UiProgressIndicator } from "@ui-sdk/svelte/progress";
  import type { ComponentProps } from "svelte";

  export type ProgressIndicatorProps = ComponentProps<typeof UiProgressIndicator>;

  let { ...rest }: ProgressIndicatorProps = $props();
</script>

<UiProgressIndicator data-fluent="progress-bar-indicator" {...rest} />
