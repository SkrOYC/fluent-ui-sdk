"use client";

import {
  Rating as UiRating,
  RatingItem as UiRatingItem,
  createRatingController,
} from "@ui-sdk/react/rating";
import type { ComponentProps } from "react";

export type RatingSize = "small" | "medium" | "large" | "extra-large";
export type RatingColor = "neutral" | "brand" | "marigold";

export type RatingProps = ComponentProps<typeof UiRating> & {
  size?: RatingSize;
  color?: RatingColor;
};

export function Rating({
  size = "medium",
  color = "neutral",
  ...props
}: RatingProps): React.JSX.Element | null {
  return <UiRating data-fluent="rating" data-size={size} data-color={color} {...props} />;
}

export type RatingItemProps = ComponentProps<typeof UiRatingItem>;

export function RatingItem(props: RatingItemProps): React.JSX.Element | null {
  return <UiRatingItem data-fluent="rating-item" {...props} />;
}

export { createRatingController };
export type {
  RatingApi,
  RatingChangeOptions,
  RatingController,
  RatingItemState,
  RatingOptions,
  RatingPrimitive,
  RatingState,
  RatingValueChangeReason,
} from "@ui-sdk/react/rating";
