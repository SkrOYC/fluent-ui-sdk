import "@ui-sdk/web/token-input";
export {
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
} from "@ui-sdk/web/token-input";

export type TagPickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TagPickerSize = "medium" | "large" | "extra-large";
export type TagPickerTagAppearance = "filled" | "outline" | "brand";
export type TagPickerTagShape = "rounded" | "circular";

export interface FluentTagPickerControlOptions {
  appearance?: TagPickerAppearance;
  size?: TagPickerSize;
}

export interface FluentTagPickerTagOptions {
  appearance?: TagPickerTagAppearance;
  shape?: TagPickerTagShape;
}

export function applyFluentTagPickerControl(
  element: HTMLElement,
  options: FluentTagPickerControlOptions = {},
): void {
  element.setAttribute("data-fluent", "tag-picker-control");
  element.setAttribute("data-appearance", options.appearance ?? "outline");
  element.setAttribute("data-size", options.size ?? "medium");
}

export function applyFluentTagPickerTag(
  element: HTMLElement,
  options: FluentTagPickerTagOptions = {},
): void {
  element.setAttribute("data-fluent", "tag-picker-tag");
  element.setAttribute("data-appearance", options.appearance ?? "filled");
  element.setAttribute("data-shape", options.shape ?? "rounded");
}

export function applyFluentTagPickerTagRemove(element: HTMLElement): void {
  element.setAttribute("data-fluent", "tag-picker-tag-remove");
}
