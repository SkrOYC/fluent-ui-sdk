"use client";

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
import { mergeClass } from "../internal/index.js";

export type FluentCarouselAppearance = "default" | "subtle" | "elevated";

export type CarouselProps = React.ComponentProps<typeof UiCarousel> & {
  appearance?: FluentCarouselAppearance;
};

export function Carousel({ appearance = "default", className, ...props }: CarouselProps) {
  return (
    <UiCarousel
      {...props}
      data-fluent="carousel"
      data-appearance={appearance}
      className={mergeClass("fluent-carousel", className)}
    />
  );
}

export type CarouselViewportProps = React.ComponentProps<typeof UiCarouselViewport>;

export function CarouselViewport({ className, ...props }: CarouselViewportProps) {
  return (
    <UiCarouselViewport
      {...props}
      data-fluent="carousel-viewport"
      className={mergeClass("fluent-carousel-viewport", className)}
    />
  );
}

export type CarouselContentProps = React.ComponentProps<typeof UiCarouselContent>;

export function CarouselContent({ className, ...props }: CarouselContentProps) {
  return (
    <UiCarouselContent
      {...props}
      data-fluent="carousel-content"
      className={mergeClass("fluent-carousel-content", className)}
    />
  );
}

export const CarouselSlider = CarouselContent;

export type CarouselItemProps = React.ComponentProps<typeof UiCarouselItem>;

export function CarouselItem({ className, ...props }: CarouselItemProps) {
  return (
    <UiCarouselItem
      {...props}
      data-fluent="carousel-item"
      className={mergeClass("fluent-carousel-item", className)}
    />
  );
}

export const CarouselCard = CarouselItem;

export type CarouselPreviousProps = React.ComponentProps<typeof UiCarouselPrevious>;

export function CarouselPrevious({ className, ...props }: CarouselPreviousProps) {
  return (
    <UiCarouselPrevious
      {...props}
      data-fluent="carousel-previous"
      className={mergeClass("fluent-carousel-previous", className)}
    />
  );
}

export type CarouselNextProps = React.ComponentProps<typeof UiCarouselNext>;

export function CarouselNext({ className, ...props }: CarouselNextProps) {
  return (
    <UiCarouselNext
      {...props}
      data-fluent="carousel-next"
      className={mergeClass("fluent-carousel-next", className)}
    />
  );
}

export type CarouselIndicatorGroupProps = React.ComponentProps<typeof UiCarouselIndicatorGroup>;

export function CarouselIndicatorGroup({ className, ...props }: CarouselIndicatorGroupProps) {
  return (
    <UiCarouselIndicatorGroup
      {...props}
      data-fluent="carousel-indicator-group"
      className={mergeClass("fluent-carousel-indicator-group", className)}
    />
  );
}

export const CarouselNav = CarouselIndicatorGroup;

export type CarouselIndicatorProps = React.ComponentProps<typeof UiCarouselIndicator>;

export function CarouselIndicator({ className, ...props }: CarouselIndicatorProps) {
  return (
    <UiCarouselIndicator
      {...props}
      data-fluent="carousel-indicator"
      className={mergeClass("fluent-carousel-indicator", className)}
    />
  );
}

export const CarouselNavButton = CarouselIndicator;

export type CarouselPlayToggleProps = React.ComponentProps<typeof UiCarouselPlayToggle>;

export function CarouselPlayToggle({ className, ...props }: CarouselPlayToggleProps) {
  return (
    <UiCarouselPlayToggle
      {...props}
      data-fluent="carousel-play-toggle"
      className={mergeClass("fluent-carousel-play-toggle", className)}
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
