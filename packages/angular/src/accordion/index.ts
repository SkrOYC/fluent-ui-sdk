import { Directive, input } from "@angular/core";
import {
  Accordion as UiAccordion,
  AccordionHeader as UiAccordionHeader,
  AccordionItem as UiAccordionItem,
  AccordionPanel as UiAccordionPanel,
  AccordionTrigger as UiAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/angular/accordion";

export type AccordionSize = "small" | "medium" | "large" | "extra-large";
export type AccordionExpandIconPosition = "start" | "end";

@Directive({
  selector: "[fluentAccordion]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiAccordion,
      inputs: [
        "value",
        "defaultValue",
        "multiple",
        "collapsible",
        "disabled",
        "keepMounted",
        "hiddenUntilFound",
        "controller",
      ],
      outputs: ["valueChange", "beforeValueChange"],
    },
  ],
  host: {
    "data-fluent": "accordion",
    "[attr.data-size]": "size()",
    "[attr.data-expand-icon-position]": "expandIconPosition()",
  },
})
export class Accordion {
  readonly size = input<AccordionSize>("medium");
  readonly expandIconPosition = input<AccordionExpandIconPosition>("start");
}

@Directive({
  selector: "[fluentAccordionItem]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiAccordionItem,
      inputs: ["value", "disabled"],
      outputs: ["beforeOpenChange", "openChangeComplete"],
    },
  ],
  host: {
    "data-fluent": "accordion-item",
  },
})
export class AccordionItem {}

@Directive({
  selector: "[fluentAccordionHeader]",
  standalone: true,
  hostDirectives: [{ directive: UiAccordionHeader }],
  host: {
    "data-fluent": "accordion-header",
    "[attr.data-size]": "size() ?? null",
    "[attr.data-expand-icon-position]": "expandIconPosition() ?? null",
  },
})
export class AccordionHeader {
  readonly size = input<AccordionSize | undefined>(undefined);
  readonly expandIconPosition = input<AccordionExpandIconPosition | undefined>(
    undefined,
  );
}

@Directive({
  selector: "[fluentAccordionTrigger]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiAccordionTrigger,
      inputs: ["disabled"],
    },
  ],
  host: {
    "data-fluent": "accordion-trigger",
  },
})
export class AccordionTrigger {}

@Directive({
  selector: "[fluentAccordionPanel]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiAccordionPanel,
      inputs: ["keepMounted", "hiddenUntilFound"],
    },
  ],
  host: {
    "data-fluent": "accordion-panel",
  },
})
export class AccordionPanel {}

export { createAccordionController };
export type {
  AccordionItemOpenChange,
  AccordionValueChange,
} from "@ui-sdk/angular/accordion";
