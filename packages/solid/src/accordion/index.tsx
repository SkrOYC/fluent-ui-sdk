import {
  Accordion as UiAccordion,
  AccordionHeader as UiAccordionHeader,
  AccordionItem as UiAccordionItem,
  AccordionPanel as UiAccordionPanel,
  AccordionTrigger as UiAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/solid/accordion";
import { omit, type ComponentProps } from "solid-js";

export type AccordionSize = "small" | "medium" | "large" | "extra-large";
export type AccordionExpandIconPosition = "start" | "end";

export type AccordionProps = ComponentProps<typeof UiAccordion> & {
  size?: AccordionSize;
  expandIconPosition?: AccordionExpandIconPosition;
};

export function Accordion(props: AccordionProps) {
  const rest = omit(props, "size", "expandIconPosition");
  return (
    <UiAccordion
      {...rest}
      data-fluent="accordion"
      data-size={props.size ?? "medium"}
      data-expand-icon-position={props.expandIconPosition ?? "start"}
    />
  );
}

export type AccordionItemProps = ComponentProps<typeof UiAccordionItem>;
export function AccordionItem(props: AccordionItemProps) {
  return <UiAccordionItem {...props} data-fluent="accordion-item" />;
}

export type AccordionHeaderProps = ComponentProps<typeof UiAccordionHeader> & {
  size?: AccordionSize;
  expandIconPosition?: AccordionExpandIconPosition;
};

export function AccordionHeader(props: AccordionHeaderProps) {
  const rest = omit(props, "size", "expandIconPosition");
  return (
    <UiAccordionHeader
      {...rest}
      data-fluent="accordion-header"
      data-size={props.size}
      data-expand-icon-position={props.expandIconPosition}
    />
  );
}

export type AccordionTriggerProps = ComponentProps<typeof UiAccordionTrigger>;
export function AccordionTrigger(props: AccordionTriggerProps) {
  return <UiAccordionTrigger {...props} data-fluent="accordion-trigger" />;
}

export type AccordionPanelProps = ComponentProps<typeof UiAccordionPanel>;
export function AccordionPanel(props: AccordionPanelProps) {
  return <UiAccordionPanel {...props} data-fluent="accordion-panel" />;
}

export { createAccordionController };
export type {
  AccordionApi,
  AccordionChangeOptions,
  AccordionController,
  AccordionHeaderState,
  AccordionItemState,
  AccordionOptions,
  AccordionPanelState,
  AccordionPrimitive,
  AccordionState,
  AccordionTriggerState,
  AccordionValueChangeReason,
} from "@ui-sdk/solid/accordion";
