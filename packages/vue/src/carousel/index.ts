import { defineComponent, h, type PropType } from "vue";
import {
  Carousel as UiCarousel,
  CarouselContent as UiCarouselContent,
  CarouselIndicator as UiCarouselIndicator,
  CarouselIndicatorGroup as UiCarouselIndicatorGroup,
  CarouselItem as UiCarouselItem,
  CarouselNext as UiCarouselNext,
  CarouselPlayToggle as UiCarouselPlayToggle,
  CarouselPrevious as UiCarouselPrevious,
  CarouselViewport as UiCarouselViewport,
  createCarouselController,
  type CarouselAlign,
  type CarouselApi,
  type CarouselContentState,
  type CarouselControlProps,
  type CarouselController,
  type CarouselIndicatorGroupState,
  type CarouselIndicatorProps,
  type CarouselIndicatorState,
  type CarouselItemState,
  type CarouselNextState,
  type CarouselOptions,
  type CarouselOrientation,
  type CarouselPageChangeReason,
  type CarouselPageOptions,
  type CarouselPlayToggleState,
  type CarouselPlayingChangeReason,
  type CarouselPlayingOptions,
  type CarouselPreviousState,
  type CarouselPrimitive,
  type CarouselSlidesPerPage,
  type CarouselState,
  type CarouselStepState,
  type CarouselViewportState,
} from "@ui-sdk/vue/carousel";

export type FluentCarouselAppearance = "default" | "subtle" | "elevated";

export const Carousel = defineComponent({
  name: "FluentCarousel",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<FluentCarouselAppearance>,
      default: "default",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiCarousel,
        {
          ...attrs,
          "data-fluent": "carousel",
          "data-appearance": props.appearance,
          class: ["fluent-carousel", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselViewport = defineComponent({
  name: "FluentCarouselViewport",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselViewport,
        {
          ...attrs,
          "data-fluent": "carousel-viewport",
          class: ["fluent-carousel-viewport", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselContent = defineComponent({
  name: "FluentCarouselContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselContent,
        {
          ...attrs,
          "data-fluent": "carousel-content",
          class: ["fluent-carousel-content", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselSlider = CarouselContent;

export const CarouselItem = defineComponent({
  name: "FluentCarouselItem",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselItem,
        {
          ...attrs,
          "data-fluent": "carousel-item",
          class: ["fluent-carousel-item", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselCard = CarouselItem;

export const CarouselPrevious = defineComponent({
  name: "FluentCarouselPrevious",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselPrevious,
        {
          ...attrs,
          "data-fluent": "carousel-previous",
          class: ["fluent-carousel-previous", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselNext = defineComponent({
  name: "FluentCarouselNext",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselNext,
        {
          ...attrs,
          "data-fluent": "carousel-next",
          class: ["fluent-carousel-next", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselIndicatorGroup = defineComponent({
  name: "FluentCarouselIndicatorGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselIndicatorGroup,
        {
          ...attrs,
          "data-fluent": "carousel-indicator-group",
          class: ["fluent-carousel-indicator-group", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselNav = CarouselIndicatorGroup;

export const CarouselIndicator = defineComponent({
  name: "FluentCarouselIndicator",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselIndicator,
        {
          ...attrs,
          "data-fluent": "carousel-indicator",
          class: ["fluent-carousel-indicator", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselNavButton = CarouselIndicator;

export const CarouselPlayToggle = defineComponent({
  name: "FluentCarouselPlayToggle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiCarouselPlayToggle,
        {
          ...attrs,
          "data-fluent": "carousel-play-toggle",
          class: ["fluent-carousel-play-toggle", attrs.class],
        },
        slots,
      );
  },
});

export const CarouselAutoplayButton = CarouselPlayToggle;

export { createCarouselController };
export type {
  CarouselAlign,
  CarouselApi,
  CarouselContentState,
  CarouselControlProps,
  CarouselController,
  CarouselIndicatorGroupState,
  CarouselIndicatorProps,
  CarouselIndicatorState,
  CarouselItemState,
  CarouselNextState,
  CarouselOptions,
  CarouselOrientation,
  CarouselPageChangeReason,
  CarouselPageOptions,
  CarouselPlayToggleState,
  CarouselPlayingChangeReason,
  CarouselPlayingOptions,
  CarouselPreviousState,
  CarouselPrimitive,
  CarouselSlidesPerPage,
  CarouselState,
  CarouselStepState,
  CarouselViewportState,
};
