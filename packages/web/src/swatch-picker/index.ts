import "@ui-sdk/web/color-picker";
import { tagFluentParts } from "../internal/index.js";

export type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
export type SwatchPickerShape = "square" | "rounded" | "circular";
export type SwatchPickerLayout = "row" | "grid";

export const SWATCH_PICKER_CLASSES = {
  root: "fluent-swatch-picker",
  group: "fluent-swatch-picker-group",
  swatch: "fluent-color-swatch",
  preview: "fluent-swatch-picker-preview",
  input: "fluent-swatch-picker-input",
} as const;

export function applyFluentSwatchPicker(
  el: HTMLElement,
  options: {
    size?: SwatchPickerSize;
    shape?: SwatchPickerShape;
    layout?: SwatchPickerLayout;
  } = {},
): () => void {
  el.setAttribute("data-fluent", "swatch-picker");
  el.setAttribute("data-size", options.size ?? "medium");
  el.setAttribute("data-shape", options.shape ?? "rounded");
  el.setAttribute("data-layout", options.layout ?? "row");
  el.classList.add(SWATCH_PICKER_CLASSES.root);

  return tagFluentParts(el, [
    {
      selector: "ui-color-picker-swatches",
      fluent: "swatch-picker-group",
      className: SWATCH_PICKER_CLASSES.group,
    },
    {
      selector: "ui-color-picker-swatch-item",
      fluent: "swatch-picker-swatch",
      className: SWATCH_PICKER_CLASSES.swatch,
    },
    {
      selector: "ui-color-picker-swatch",
      fluent: "swatch-picker-preview",
      className: SWATCH_PICKER_CLASSES.preview,
    },
    {
      selector: "ui-color-picker-input",
      fluent: "swatch-picker-input",
      className: SWATCH_PICKER_CLASSES.input,
    },
  ]);
}
