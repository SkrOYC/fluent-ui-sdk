import {
  Accordion as UiAccordion,
  AccordionHeader as UiAccordionHeader,
  AccordionItem as UiAccordionItem,
  AccordionPanel as UiAccordionPanel,
  AccordionTrigger as UiAccordionTrigger,
  createAccordionController,
} from "@ui-sdk/vue/accordion";
import { defineComponent, h, type PropType } from "vue";

export type AccordionSize = "small" | "medium" | "large" | "extra-large";
export type AccordionExpandIconPosition = "start" | "end";

export const Accordion = defineComponent({
  name: "FluentAccordion",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<AccordionSize>,
      default: "medium",
    },
    expandIconPosition: {
      type: String as PropType<AccordionExpandIconPosition>,
      default: "start",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiAccordion,
        {
          ...attrs,
          "data-fluent": "accordion",
          "data-size": props.size,
          "data-expand-icon-position": props.expandIconPosition,
        },
        slots,
      );
  },
});

export const AccordionItem = defineComponent({
  name: "FluentAccordionItem",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiAccordionItem,
        { ...attrs, value: props.value, "data-fluent": "accordion-item" },
        slots,
      );
  },
});

export const AccordionHeader = defineComponent({
  name: "FluentAccordionHeader",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<AccordionSize>,
      default: undefined,
    },
    expandIconPosition: {
      type: String as PropType<AccordionExpandIconPosition>,
      default: undefined,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiAccordionHeader,
        {
          ...attrs,
          "data-fluent": "accordion-header",
          "data-size": props.size,
          "data-expand-icon-position": props.expandIconPosition,
        },
        slots,
      );
  },
});

export const AccordionTrigger = defineComponent({
  name: "FluentAccordionTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiAccordionTrigger, { ...attrs, "data-fluent": "accordion-trigger" }, slots);
  },
});

export const AccordionPanel = defineComponent({
  name: "FluentAccordionPanel",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiAccordionPanel, { ...attrs, "data-fluent": "accordion-panel" }, slots);
  },
});

export { createAccordionController };
export type {
  AccordionApi,
  AccordionChangeOptions,
  AccordionController,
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
} from "@ui-sdk/vue/accordion";
