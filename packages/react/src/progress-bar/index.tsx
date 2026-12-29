"use client";

import {
  Progress as UiProgress,
  ProgressIndicator as UiProgressIndicator,
  ProgressLabel as UiProgressLabel,
  ProgressTrack as UiProgressTrack,
  ProgressValue as UiProgressValue,
} from "@ui-sdk/react/progress";
import type { ComponentProps } from "react";

export type ProgressBarShape = "rounded" | "square";
export type ProgressBarThickness = "medium" | "large";
export type ProgressBarColor = "brand" | "success" | "warning" | "error";

export type ProgressBarProps = Omit<ComponentProps<typeof UiProgress>, "color"> & {
  shape?: ProgressBarShape;
  thickness?: ProgressBarThickness;
  color?: ProgressBarColor;
};

export function ProgressBar({
  shape = "rounded",
  thickness = "medium",
  color = "brand",
  children,
  ...props
}: ProgressBarProps) {
  return (
    <UiProgress
      data-fluent="progress-bar"
      data-shape={shape}
      data-thickness={thickness}
      data-color={color}
      {...props}
    >
      {children ?? (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </UiProgress>
  );
}

export type ProgressTrackProps = ComponentProps<typeof UiProgressTrack>;
export function ProgressTrack(props: ProgressTrackProps) {
  return <UiProgressTrack data-fluent="progress-bar-track" {...props} />;
}

export type ProgressIndicatorProps = ComponentProps<typeof UiProgressIndicator>;
export function ProgressIndicator(props: ProgressIndicatorProps) {
  return <UiProgressIndicator data-fluent="progress-bar-indicator" {...props} />;
}

export type ProgressLabelProps = ComponentProps<typeof UiProgressLabel>;
export function ProgressLabel(props: ProgressLabelProps) {
  return <UiProgressLabel data-fluent="progress-bar-label" {...props} />;
}

export type ProgressValueProps = ComponentProps<typeof UiProgressValue>;
export function ProgressValue(props: ProgressValueProps) {
  return <UiProgressValue data-fluent="progress-bar-value" {...props} />;
}

export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
} from "@ui-sdk/react/progress";
