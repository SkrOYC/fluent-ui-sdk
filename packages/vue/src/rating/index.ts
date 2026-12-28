import { defineComponent, h, type PropType } from "vue";
import {
  Rating as UiRating,
  RatingItem as UiRatingItem,
  createRatingController,
} from "@ui-sdk/vue/rating";

export type RatingSize = "small" | "medium" | "large" | "extra-large";
export type RatingColor = "neutral" | "brand" | "marigold";

export const Rating = defineComponent({
  name: "FluentRating",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<RatingSize>,
      default: "medium",
    },
    color: {
      type: String as PropType<RatingColor>,
      default: "neutral",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiRating,
        {
          ...attrs,
          "data-fluent": "rating",
          "data-size": props.size,
          "data-color": props.color,
        },
        slots,
      );
  },
});

export const RatingItem = defineComponent({
  name: "FluentRatingItem",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(UiRatingItem, { ...attrs, "data-fluent": "rating-item" }, slots);
  },
});

export { createRatingController };
export type {
  RatingApi,
  RatingChangeOptions,
  RatingController,
  RatingItemProps,
  RatingItemState,
  RatingOptions,
  RatingPrimitive,
  RatingState,
  RatingValueChangeReason,
} from "@ui-sdk/vue/rating";
