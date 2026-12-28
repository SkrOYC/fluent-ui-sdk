import "@ui-sdk/web/rating";

export type RatingSize = "small" | "medium" | "large" | "extra-large";
export type RatingColor = "neutral" | "brand" | "marigold";

export function applyFluentRating(
  el: HTMLElement,
  options: {
    size?: RatingSize;
    color?: RatingColor;
  } = {},
): void {
  el.setAttribute("data-fluent", "rating");
  el.setAttribute("data-size", options.size ?? "medium");
  el.setAttribute("data-color", options.color ?? "neutral");

  for (const item of el.querySelectorAll("ui-rating-item")) {
    item.setAttribute("data-fluent", "rating-item");
  }
}

export { createRatingController, ratingItemValues } from "@ui-sdk/core/rating";
export type {
  RatingApi,
  RatingChangeOptions,
  RatingController,
  RatingEvents,
  RatingItemProps,
  RatingItemState,
  RatingOptions,
  RatingPrimitive,
  RatingState,
  RatingValueChangeReason,
  UiRatingElement,
} from "@ui-sdk/web/rating";
