import { Directive, input } from "@angular/core";
import {
  Progress as UiProgress,
  ProgressIndicator as UiProgressIndicator,
  ProgressLabel as UiProgressLabel,
  ProgressTrack as UiProgressTrack,
  ProgressValue as UiProgressValue,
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

@Directive({
  selector: "[fluentProgressTrack]",
  standalone: true,
  hostDirectives: [UiProgressTrack],
  host: {
    "[attr.data-fluent]": "'progress-bar-track'",
  },
})
export class ProgressTrack {}

@Directive({
  selector: "[fluentProgressIndicator]",
  standalone: true,
  hostDirectives: [UiProgressIndicator],
  host: {
    "[attr.data-fluent]": "'progress-bar-indicator'",
  },
})
export class ProgressIndicator {}

@Directive({
  selector: "[fluentProgressLabel]",
  standalone: true,
  hostDirectives: [UiProgressLabel],
  host: {
    "[attr.data-fluent]": "'progress-bar-label'",
  },
})
export class ProgressLabel {}

@Directive({
  selector: "[fluentProgressValue]",
  standalone: true,
  hostDirectives: [UiProgressValue],
  host: {
    "[attr.data-fluent]": "'progress-bar-value'",
  },
})
export class ProgressValue {}

export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
} from "@ui-sdk/angular/progress";
