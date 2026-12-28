import "@ui-sdk/web/separator";

export type DividerAppearance = "default" | "strong" | "subtle" | "brand";
export type DividerAlignContent = "start" | "center" | "end";

export function applyFluentDivider(
  el: HTMLElement,
  options: {
    appearance?: DividerAppearance;
    alignContent?: DividerAlignContent;
    inset?: boolean;
    vertical?: boolean;
  } = {},
): void {
  el.setAttribute("data-fluent", "divider");
  el.setAttribute("data-appearance", options.appearance ?? "default");
  el.setAttribute("data-align-content", options.alignContent ?? "center");
  if (options.inset) {
    el.setAttribute("data-inset", "true");
  } else {
    el.removeAttribute("data-inset");
  }
  if (options.vertical === true) {
    el.setAttribute("orientation", "vertical");
  } else if (options.vertical === false) {
    el.setAttribute("orientation", "horizontal");
  }
}

export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
  UiSeparatorElement,
} from "@ui-sdk/web/separator";
