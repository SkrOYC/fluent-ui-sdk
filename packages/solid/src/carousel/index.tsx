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
  type CarouselIndicatorProps as UiCarouselIndicatorProps,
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
} from "@ui-sdk/solid/carousel";
import type { ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";

export type FluentCarouselAppearance = "default" | "subtle" | "elevated";

export type CarouselProps = ComponentProps<typeof UiCarousel> & {
  appearance?: FluentCarouselAppearance;
};

export function Carousel(props: CarouselProps): JSX.Element {
  return (
    <UiCarousel
      data-fluent="carousel"
      data-appearance={props.appearance ?? "default"}
      class={props.class ? `fluent-carousel ${props.class}` : "fluent-carousel"}
      {...props}
    />
  );
}

export type CarouselViewportProps = ComponentProps<typeof UiCarouselViewport>;

export function CarouselViewport(props: CarouselViewportProps): JSX.Element {
  return (
    <UiCarouselViewport
      data-fluent="carousel-viewport"
      class={props.class ? `fluent-carousel-viewport ${props.class}` : "fluent-carousel-viewport"}
      {...props}
    />
  );
}

export type CarouselContentProps = ComponentProps<typeof UiCarouselContent>;

export function CarouselContent(props: CarouselContentProps): JSX.Element {
  return (
    <UiCarouselContent
      data-fluent="carousel-content"
      class={props.class ? `fluent-carousel-content ${props.class}` : "fluent-carousel-content"}
      {...props}
    />
  );
}

export const CarouselSlider = CarouselContent;

export type CarouselItemProps = ComponentProps<typeof UiCarouselItem>;

export function CarouselItem(props: CarouselItemProps): JSX.Element {
  return (
    <UiCarouselItem
      data-fluent="carousel-item"
      class={props.class ? `fluent-carousel-item ${props.class}` : "fluent-carousel-item"}
      {...props}
    />
  );
}

export const CarouselCard = CarouselItem;

export type CarouselPreviousProps = ComponentProps<typeof UiCarouselPrevious>;

export function CarouselPrevious(props: CarouselPreviousProps): JSX.Element {
  return (
    <UiCarouselPrevious
      data-fluent="carousel-previous"
      class={props.class ? `fluent-carousel-previous ${props.class}` : "fluent-carousel-previous"}
      {...props}
    />
  );
}

export type CarouselNextProps = ComponentProps<typeof UiCarouselNext>;

export function CarouselNext(props: CarouselNextProps): JSX.Element {
  return (
    <UiCarouselNext
      data-fluent="carousel-next"
      class={props.class ? `fluent-carousel-next ${props.class}` : "fluent-carousel-next"}
      {...props}
    />
  );
}

export type CarouselIndicatorGroupProps = ComponentProps<typeof UiCarouselIndicatorGroup>;

export function CarouselIndicatorGroup(props: CarouselIndicatorGroupProps): JSX.Element {
  return (
    <UiCarouselIndicatorGroup
      data-fluent="carousel-indicator-group"
      class={
        props.class
          ? `fluent-carousel-indicator-group ${props.class}`
          : "fluent-carousel-indicator-group"
      }
      {...props}
    />
  );
}

export const CarouselNav = CarouselIndicatorGroup;

export type CarouselIndicatorProps = ComponentProps<typeof UiCarouselIndicator>;

export function CarouselIndicator(props: CarouselIndicatorProps): JSX.Element {
  return (
    <UiCarouselIndicator
      data-fluent="carousel-indicator"
      class={props.class ? `fluent-carousel-indicator ${props.class}` : "fluent-carousel-indicator"}
      {...props}
    />
  );
}

export const CarouselNavButton = CarouselIndicator;

export type CarouselPlayToggleProps = ComponentProps<typeof UiCarouselPlayToggle>;

export function CarouselPlayToggle(props: CarouselPlayToggleProps): JSX.Element {
  return (
    <UiCarouselPlayToggle
      data-fluent="carousel-play-toggle"
      class={
        props.class ? `fluent-carousel-play-toggle ${props.class}` : "fluent-carousel-play-toggle"
      }
      {...props}
    />
  );
}

export const CarouselAutoplayButton = CarouselPlayToggle;

export { createCarouselController };
export type {
  CarouselAlign,
  CarouselApi,
  CarouselContentState,
  CarouselControlProps,
  CarouselController,
  CarouselIndicatorGroupState,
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
  UiCarouselIndicatorProps,
};
