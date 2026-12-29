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
import { omit, type ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";
import { mergeClass } from "../internal/index.js";

export type FluentCarouselAppearance = "default" | "subtle" | "elevated";

export type CarouselProps = ComponentProps<typeof UiCarousel> & {
  appearance?: FluentCarouselAppearance;
};

export function Carousel(props: CarouselProps): JSX.Element {
  const rest = omit(props, "appearance", "class");
  return (
    <UiCarousel
      {...rest}
      data-fluent="carousel"
      data-appearance={props.appearance ?? "default"}
      class={mergeClass("fluent-carousel", props.class)}
    />
  );
}

export type CarouselViewportProps = ComponentProps<typeof UiCarouselViewport>;

export function CarouselViewport(props: CarouselViewportProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselViewport
      {...rest}
      data-fluent="carousel-viewport"
      class={mergeClass("fluent-carousel-viewport", props.class)}
    />
  );
}

export type CarouselContentProps = ComponentProps<typeof UiCarouselContent>;

export function CarouselContent(props: CarouselContentProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselContent
      {...rest}
      data-fluent="carousel-content"
      class={mergeClass("fluent-carousel-content", props.class)}
    />
  );
}

export const CarouselSlider = CarouselContent;

export type CarouselItemProps = ComponentProps<typeof UiCarouselItem>;

export function CarouselItem(props: CarouselItemProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselItem
      {...rest}
      data-fluent="carousel-item"
      class={mergeClass("fluent-carousel-item", props.class)}
    />
  );
}

export const CarouselCard = CarouselItem;

export type CarouselPreviousProps = ComponentProps<typeof UiCarouselPrevious>;

export function CarouselPrevious(props: CarouselPreviousProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselPrevious
      {...rest}
      data-fluent="carousel-previous"
      class={mergeClass("fluent-carousel-previous", props.class)}
    />
  );
}

export type CarouselNextProps = ComponentProps<typeof UiCarouselNext>;

export function CarouselNext(props: CarouselNextProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselNext
      {...rest}
      data-fluent="carousel-next"
      class={mergeClass("fluent-carousel-next", props.class)}
    />
  );
}

export type CarouselIndicatorGroupProps = ComponentProps<typeof UiCarouselIndicatorGroup>;

export function CarouselIndicatorGroup(props: CarouselIndicatorGroupProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselIndicatorGroup
      {...rest}
      data-fluent="carousel-indicator-group"
      class={mergeClass("fluent-carousel-indicator-group", props.class)}
    />
  );
}

export const CarouselNav = CarouselIndicatorGroup;

export type CarouselIndicatorProps = ComponentProps<typeof UiCarouselIndicator>;

export function CarouselIndicator(props: CarouselIndicatorProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselIndicator
      {...rest}
      data-fluent="carousel-indicator"
      class={mergeClass("fluent-carousel-indicator", props.class)}
    />
  );
}

export const CarouselNavButton = CarouselIndicator;

export type CarouselPlayToggleProps = ComponentProps<typeof UiCarouselPlayToggle>;

export function CarouselPlayToggle(props: CarouselPlayToggleProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiCarouselPlayToggle
      {...rest}
      data-fluent="carousel-play-toggle"
      class={mergeClass("fluent-carousel-play-toggle", props.class)}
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
