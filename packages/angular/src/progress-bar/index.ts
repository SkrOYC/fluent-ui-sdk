import { Directive, input } from "@angular/core";
import {
  Progress as UiProgress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/angular/progress";

export type ProgressBarShape = "rounded" | "square";
export type ProgressBarThickness = "medium" | "large";
export type ProgressBarColor = "brand" | "success" | "warning" | "error";

@Directive({
  selector: "[fluentProgressBar]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiProgress,
      inputs: ["debug", "min", "max", "format", "locale", "getValueLabel", "value"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'progress-bar'",
    "[attr.data-shape]": "shape()",
    "[attr.data-thickness]": "thickness()",
    "[attr.data-color]": "color()",
  },
})
export class ProgressBar {
  readonly shape = input<ProgressBarShape>("rounded");
  readonly thickness = input<ProgressBarThickness>("medium");
  readonly color = input<ProgressBarColor>("brand");
}

export { ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };

export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
} from "@ui-sdk/angular/progress";
