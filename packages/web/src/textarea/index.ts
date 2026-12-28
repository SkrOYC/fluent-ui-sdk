import "@ui-sdk/web/textarea";

export type TextareaAppearance =
  | "outline"
  | "filled-darker"
  | "filled-lighter"
  | "filled-darker-shadow"
  | "filled-lighter-shadow";
export type TextareaSize = "small" | "medium" | "large";
export type TextareaResize = "none" | "horizontal" | "vertical" | "both";

export function applyFluentTextarea(
  el: HTMLElement,
  options: {
    appearance?: TextareaAppearance;
    size?: TextareaSize;
    resize?: TextareaResize;
  } = {},
): void {
  el.setAttribute("data-fluent", "textarea");
  el.setAttribute("data-appearance", options.appearance ?? "outline");
  el.setAttribute("data-size", options.size ?? "medium");
  el.setAttribute("data-resize", options.resize ?? "none");
}

export { createInputController } from "@ui-sdk/web/textarea";
export type {
  InputController,
  TextareaOptions,
  TextareaPrimitive,
  TextareaProps,
  TextareaState,
  TextareaSubmitDetails,
  UiTextareaElement,
} from "@ui-sdk/web/textarea";
