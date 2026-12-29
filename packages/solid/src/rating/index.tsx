import {
  Rating as UiRating,
  RatingItem as UiRatingItem,
  createRatingController,
} from "@ui-sdk/solid/rating";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type RatingSize = "small" | "medium" | "large" | "extra-large";
export type RatingColor = "neutral" | "brand" | "marigold";

export type RatingProps = ComponentProps<typeof UiRating> & {
  size?: RatingSize;
  color?: RatingColor;
};

export function Rating(props: RatingProps): JSX.Element {
  const rest = omit(props, "size", "color");
  return (
    <UiRating
      {...rest}
      data-fluent="rating"
      data-size={props.size ?? "medium"}
      data-color={props.color ?? "neutral"}
    />
  );
}

export type RatingItemProps = ComponentProps<typeof UiRatingItem>;

export function RatingItem(props: RatingItemProps): JSX.Element {
  return <UiRatingItem {...props} data-fluent="rating-item" />;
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
} from "@ui-sdk/solid/rating";
