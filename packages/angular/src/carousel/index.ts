import { Directive, input } from "@angular/core";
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
  type CarouselPageChange,
  type CarouselPageChangeReason,
  type CarouselPageOptions,
  type CarouselPlayToggleState,
  type CarouselPlayingChange,
  type CarouselPlayingChangeReason,
  type CarouselPlayingOptions,
  type CarouselPreviousState,
  type CarouselPrimitive,
  type CarouselSlidesPerPage,
  type CarouselState,
  type CarouselStepState,
  type CarouselViewportState,
} from "@ui-sdk/angular/carousel";

export type FluentCarouselAppearance = "default" | "subtle" | "elevated";

@Directive({
  selector: "[fluentCarousel]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiCarousel,
      inputs: [
        "debug",
        "page",
        "defaultPage",
        "playing",
        "defaultPlaying",
        "interval",
        "orientation",
        "align",
        "slidesPerPage",
        "loop",
        "skipSnaps",
        "dragFree",
        "drag",
        "disabled",
        "controller",
      ],
      outputs: [
        "pageChange",
        "beforePageChange",
        "pageChangeComplete",
        "playingChange",
        "beforePlayingChange",
      ],
    },
  ],
  host: {
    "[attr.data-fluent]": "'carousel'",
    "[attr.data-appearance]": "appearance()",
    class: "fluent-carousel",
  },
})
export class Carousel {
  readonly appearance = input<FluentCarouselAppearance>("default");
}

@Directive({
  selector: "[fluentCarouselViewport]",
  standalone: true,
  hostDirectives: [{ directive: UiCarouselViewport }],
  host: {
    "[attr.data-fluent]": "'carousel-viewport'",
    class: "fluent-carousel-viewport",
  },
})
export class CarouselViewport {}

@Directive({
  selector: "[fluentCarouselContent], [fluentCarouselSlider]",
  standalone: true,
  hostDirectives: [{ directive: UiCarouselContent }],
  host: {
    "[attr.data-fluent]": "'carousel-content'",
    class: "fluent-carousel-content",
  },
})
export class CarouselContent {}

export const CarouselSlider = CarouselContent;

@Directive({
  selector: "[fluentCarouselItem], [fluentCarouselCard]",
  standalone: true,
  hostDirectives: [{ directive: UiCarouselItem }],
  host: {
    "[attr.data-fluent]": "'carousel-item'",
    class: "fluent-carousel-item",
  },
})
export class CarouselItem {}

export const CarouselCard = CarouselItem;

@Directive({
  selector: "[fluentCarouselPrevious]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiCarouselPrevious,
      inputs: ["controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'carousel-previous'",
    class: "fluent-carousel-previous",
  },
})
export class CarouselPrevious {}

@Directive({
  selector: "[fluentCarouselNext]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiCarouselNext,
      inputs: ["controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'carousel-next'",
    class: "fluent-carousel-next",
  },
})
export class CarouselNext {}

@Directive({
  selector: "[fluentCarouselIndicatorGroup], [fluentCarouselNav]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiCarouselIndicatorGroup,
      inputs: ["controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'carousel-indicator-group'",
    class: "fluent-carousel-indicator-group",
  },
})
export class CarouselIndicatorGroup {}

export const CarouselNav = CarouselIndicatorGroup;

@Directive({
  selector: "[fluentCarouselIndicator], [fluentCarouselNavButton]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiCarouselIndicator,
      inputs: ["page"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'carousel-indicator'",
    class: "fluent-carousel-indicator",
  },
})
export class CarouselIndicator {}

export const CarouselNavButton = CarouselIndicator;

@Directive({
  selector: "[fluentCarouselPlayToggle], [fluentCarouselAutoplayButton]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiCarouselPlayToggle,
      inputs: ["controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'carousel-play-toggle'",
    class: "fluent-carousel-play-toggle",
  },
})
export class CarouselPlayToggle {}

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
  CarouselPageChange,
  CarouselPageChangeReason,
  CarouselPageOptions,
  CarouselPlayToggleState,
  CarouselPlayingChange,
  CarouselPlayingChangeReason,
  CarouselPlayingOptions,
  CarouselPreviousState,
  CarouselPrimitive,
  CarouselSlidesPerPage,
  CarouselState,
  CarouselStepState,
  CarouselViewportState,
};
