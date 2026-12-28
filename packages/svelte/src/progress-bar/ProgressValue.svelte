<script lang="ts">
  import { ProgressValue as UiProgressValue } from "@ui-sdk/svelte/progress";
  import type { ComponentProps } from "svelte";

  export type ProgressValueProps = ComponentProps<typeof UiProgressValue>;

  let { ...rest }: ProgressValueProps = $props();
</script>

<UiProgressValue data-fluent="progress-bar-value" {...rest} />
