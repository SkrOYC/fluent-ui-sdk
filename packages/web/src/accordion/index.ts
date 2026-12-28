import "@ui-sdk/web/accordion";
export { createAccordionController } from "@ui-sdk/web/accordion";
export type {
  AccordionApi,
  AccordionChangeOptions,
  AccordionController,
  AccordionEvents,
  AccordionHeaderProps,
  AccordionHeaderState,
  AccordionItemProps,
  AccordionItemState,
  AccordionOptions,
  AccordionPanelProps,
  AccordionPanelState,
  AccordionPrimitive,
  AccordionState,
  AccordionTriggerProps,
  AccordionTriggerState,
  AccordionValueChangeReason,
  UiAccordionElement,
} from "@ui-sdk/web/accordion";

export type AccordionSize = "small" | "medium" | "large" | "extra-large";
export type AccordionExpandIconPosition = "start" | "end";

export interface FluentAccordionOptions {
  size?: AccordionSize;
  expandIconPosition?: AccordionExpandIconPosition;
}

export function applyFluentAccordion(
  element: HTMLElement,
  options: FluentAccordionOptions = {},
): void {
  element.setAttribute("data-fluent", "accordion");
  element.setAttribute("data-size", options.size ?? "medium");
  element.setAttribute(
    "data-expand-icon-position",
    options.expandIconPosition ?? "start",
  );
}

export function applyFluentAccordionItem(element: HTMLElement): void {
  element.setAttribute("data-fluent", "accordion-item");
}

export function applyFluentAccordionHeader(
  element: HTMLElement,
  options: FluentAccordionOptions = {},
): void {
  element.setAttribute("data-fluent", "accordion-header");
  if (options.size !== undefined) {
    element.setAttribute("data-size", options.size);
  } else {
    element.removeAttribute("data-size");
  }
  if (options.expandIconPosition !== undefined) {
    element.setAttribute("data-expand-icon-position", options.expandIconPosition);
  } else {
    element.removeAttribute("data-expand-icon-position");
  }
}

export function applyFluentAccordionTrigger(element: HTMLElement): void {
  element.setAttribute("data-fluent", "accordion-trigger");
}

export function applyFluentAccordionPanel(element: HTMLElement): void {
  element.setAttribute("data-fluent", "accordion-panel");
}
