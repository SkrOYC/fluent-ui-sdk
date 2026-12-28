import "@ui-sdk/web/progress";

export type ProgressBarShape = "rounded" | "square";
export type ProgressBarThickness = "medium" | "large";
export type ProgressBarColor = "brand" | "success" | "warning" | "error";

export function applyFluentProgressBar(
  el: HTMLElement,
  options: {
    shape?: ProgressBarShape;
    thickness?: ProgressBarThickness;
    color?: ProgressBarColor;
  } = {},
): void {
  el.setAttribute("data-fluent", "progress-bar");
  el.setAttribute("data-shape", options.shape ?? "rounded");
  el.setAttribute("data-thickness", options.thickness ?? "medium");
  el.setAttribute("data-color", options.color ?? "brand");

  const track = el.querySelector("ui-progress-track");
  if (track) track.setAttribute("data-fluent", "progress-bar-track");
  const indicator = el.querySelector("ui-progress-indicator");
  if (indicator) indicator.setAttribute("data-fluent", "progress-bar-indicator");
  const label = el.querySelector("ui-progress-label");
  if (label) label.setAttribute("data-fluent", "progress-bar-label");
  const value = el.querySelector("ui-progress-value");
  if (value) value.setAttribute("data-fluent", "progress-bar-value");
}

export type {
  GaugeLabelDetails,
  NumberFormat,
  ProgressOptions,
  ProgressPrimitive,
  ProgressState,
  ProgressStatus,
  ProgressValueState,
  UiGaugeElement,
} from "@ui-sdk/web/progress";
