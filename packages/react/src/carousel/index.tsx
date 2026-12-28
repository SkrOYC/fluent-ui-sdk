import * as React from "react";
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
} from "@ui-sdk/react/carousel";

export type FluentCarouselAppearance = "default" | "subtle" | "elevated";

export type CarouselProps = React.ComponentProps<typeof UiCarousel> & {
  appearance?: FluentCarouselAppearance;
};

export function Carousel({ appearance = "default", className, ...props }: CarouselProps) {
  return (
    <UiCarousel
      data-fluent="carousel"
      data-appearance={appearance}
      className={className ? `fluent-carousel ${className}` : "fluent-carousel"}
      {...props}
    />
  );
}

export type CarouselViewportProps = React.ComponentProps<typeof UiCarouselViewport>;

export function CarouselViewport({ className, ...props }: CarouselViewportProps) {
  return (
    <UiCarouselViewport
      data-fluent="carousel-viewport"
      className={className ? `fluent-carousel-viewport ${className}` : "fluent-carousel-viewport"}
      {...props}
    />
  );
}

export type CarouselContentProps = React.ComponentProps<typeof UiCarouselContent>;

export function CarouselContent({ className, ...props }: CarouselContentProps) {
  return (
    <UiCarouselContent
      data-fluent="carousel-content"
      className={className ? `fluent-carousel-content ${className}` : "fluent-carousel-content"}
      {...props}
    />
  );
}

export const CarouselSlider = CarouselContent;

export type CarouselItemProps = React.ComponentProps<typeof UiCarouselItem>;

export function CarouselItem({ className, ...props }: CarouselItemProps) {
  return (
    <UiCarouselItem
      data-fluent="carousel-item"
      className={className ? `fluent-carousel-item ${className}` : "fluent-carousel-item"}
      {...props}
    />
  );
}

export const CarouselCard = CarouselItem;

export type CarouselPreviousProps = React.ComponentProps<typeof UiCarouselPrevious>;

export function CarouselPrevious({ className, ...props }: CarouselPreviousProps) {
  return (
    <UiCarouselPrevious
      data-fluent="carousel-previous"
      className={className ? `fluent-carousel-previous ${className}` : "fluent-carousel-previous"}
      {...props}
    />
  );
}

export type CarouselNextProps = React.ComponentProps<typeof UiCarouselNext>;

export function CarouselNext({ className, ...props }: CarouselNextProps) {
  return (
    <UiCarouselNext
      data-fluent="carousel-next"
      className={className ? `fluent-carousel-next ${className}` : "fluent-carousel-next"}
      {...props}
    />
  );
}

export type CarouselIndicatorGroupProps = React.ComponentProps<typeof UiCarouselIndicatorGroup>;

export function CarouselIndicatorGroup({ className, ...props }: CarouselIndicatorGroupProps) {
  return (
    <UiCarouselIndicatorGroup
      data-fluent="carousel-indicator-group"
      className={
        className
          ? `fluent-carousel-indicator-group ${className}`
          : "fluent-carousel-indicator-group"
      }
      {...props}
    />
  );
}

export const CarouselNav = CarouselIndicatorGroup;

export type CarouselIndicatorProps = React.ComponentProps<typeof UiCarouselIndicator>;

export function CarouselIndicator({ className, ...props }: CarouselIndicatorProps) {
  return (
    <UiCarouselIndicator
      data-fluent="carousel-indicator"
      className={className ? `fluent-carousel-indicator ${className}` : "fluent-carousel-indicator"}
      {...props}
    />
  );
}

export const CarouselNavButton = CarouselIndicator;

export type CarouselPlayToggleProps = React.ComponentProps<typeof UiCarouselPlayToggle>;

export function CarouselPlayToggle({ className, ...props }: CarouselPlayToggleProps) {
  return (
    <UiCarouselPlayToggle
      data-fluent="carousel-play-toggle"
      className={
        className ? `fluent-carousel-play-toggle ${className}` : "fluent-carousel-play-toggle"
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
