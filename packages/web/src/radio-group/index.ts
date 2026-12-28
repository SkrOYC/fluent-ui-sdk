import "@ui-sdk/web/radio";

export type RadioGroupLayout = "vertical" | "horizontal" | "horizontal-stacked";

export function applyFluentRadioGroup(
  el: HTMLElement,
  options: { layout?: RadioGroupLayout } = {},
): void {
  el.setAttribute("data-fluent", "radio-group");
  el.setAttribute("data-layout", options.layout ?? "vertical");
}

export function applyFluentRadio(el: HTMLElement): void {
  el.setAttribute("data-fluent", "radio");
}

export { createRadioGroupController } from "@ui-sdk/web/radio";
export type {
  RadioGroupApi,
  RadioGroupChangeOptions,
  RadioGroupController,
  RadioGroupEvents,
  RadioGroupOptions,
  RadioGroupPrimitive,
  RadioGroupState,
  RadioGroupValueChangeReason,
  RadioIndicatorProps,
  RadioIndicatorState,
  RadioProps,
  RadioState,
  UiRadioElement,
  UiRadioGroupElement,
} from "@ui-sdk/web/radio";
