<script lang="ts">
  import {
    Progress as UiProgress,
    ProgressIndicator as UiProgressIndicator,
    ProgressTrack as UiProgressTrack,
  } from "@ui-sdk/svelte/progress";
  import type { ComponentProps } from "svelte";

  export type ProgressBarShape = "rounded" | "square";
  export type ProgressBarThickness = "medium" | "large";
  export type ProgressBarColor = "brand" | "success" | "warning" | "error";

  type UiProgressProps = Omit<ComponentProps<typeof UiProgress>, "color">;

  export type ProgressBarProps = UiProgressProps & {
    shape?: ProgressBarShape;
    thickness?: ProgressBarThickness;
    color?: ProgressBarColor;
  };

  let {
    shape = "rounded",
    thickness = "medium",
    color = "brand",
    ...rest
  }: ProgressBarProps = $props();
</script>

{#if rest["children"]}
  <UiProgress
    data-fluent="progress-bar"
    data-shape={shape}
    data-thickness={thickness}
    data-color={color}
    {...rest}
  />
{:else}
  <UiProgress
    data-fluent="progress-bar"
    data-shape={shape}
    data-thickness={thickness}
    data-color={color}
    {...rest}
  >
    <UiProgressTrack data-fluent="progress-bar-track">
      <UiProgressIndicator data-fluent="progress-bar-indicator" />
    </UiProgressTrack>
  </UiProgress>
{/if}
