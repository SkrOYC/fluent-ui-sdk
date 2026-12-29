import "@ui-sdk/web/progress";
import { tagFluentParts } from "../internal/index.js";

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
): () => void {
  el.setAttribute("data-fluent", "progress-bar");
  el.setAttribute("data-shape", options.shape ?? "rounded");
  el.setAttribute("data-thickness", options.thickness ?? "medium");
  el.setAttribute("data-color", options.color ?? "brand");

  return tagFluentParts(el, [
    { selector: "ui-progress-track", fluent: "progress-bar-track" },
    { selector: "ui-progress-indicator", fluent: "progress-bar-indicator" },
    { selector: "ui-progress-label", fluent: "progress-bar-label" },
    { selector: "ui-progress-value", fluent: "progress-bar-value" },
  ]);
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
