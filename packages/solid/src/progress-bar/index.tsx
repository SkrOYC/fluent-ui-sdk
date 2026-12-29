import {
  Progress as UiProgress,
  ProgressIndicator as UiProgressIndicator,
  ProgressLabel as UiProgressLabel,
  ProgressTrack as UiProgressTrack,
  ProgressValue as UiProgressValue,
} from "@ui-sdk/solid/progress";
import { omit, type ComponentProps } from "solid-js";

export type ProgressBarShape = "rounded" | "square";
export type ProgressBarThickness = "medium" | "large";
export type ProgressBarColor = "brand" | "success" | "warning" | "error";

export type ProgressBarProps = Omit<ComponentProps<typeof UiProgress>, "color"> & {
  shape?: ProgressBarShape;
  thickness?: ProgressBarThickness;
  color?: ProgressBarColor;
};

export function ProgressBar(props: ProgressBarProps) {
  const rest = omit(props, "shape", "thickness", "color", "children");
  return (
    <UiProgress
      {...rest}
      data-fluent="progress-bar"
      data-shape={props.shape ?? "rounded"}
      data-thickness={props.thickness ?? "medium"}
      data-color={props.color ?? "brand"}
    >
      {props.children ?? (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </UiProgress>
  );
}

export type ProgressTrackProps = ComponentProps<typeof UiProgressTrack>;
export function ProgressTrack(props: ProgressTrackProps) {
  return <UiProgressTrack {...props} data-fluent="progress-bar-track" />;
}

export type ProgressIndicatorProps = ComponentProps<typeof UiProgressIndicator>;
export function ProgressIndicator(props: ProgressIndicatorProps) {
  return <UiProgressIndicator {...props} data-fluent="progress-bar-indicator" />;
}

export type ProgressLabelProps = ComponentProps<typeof UiProgressLabel>;
export function ProgressLabel(props: ProgressLabelProps) {
  return <UiProgressLabel {...props} data-fluent="progress-bar-label" />;
}

export type ProgressValueProps = ComponentProps<typeof UiProgressValue>;
export function ProgressValue(props: ProgressValueProps) {
  return <UiProgressValue {...props} data-fluent="progress-bar-value" />;
}

export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
} from "@ui-sdk/solid/progress";
