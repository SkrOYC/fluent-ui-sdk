import { Directive, inject, input } from "@angular/core";
import {
  Rating as UiRating,
  RatingItem as UiRatingItem,
  createRatingController,
} from "@ui-sdk/angular/rating";

export type RatingSize = "small" | "medium" | "large" | "extra-large";
export type RatingColor = "neutral" | "brand" | "marigold";

@Directive({
  selector: "[fluentRating]",
  exportAs: "fluentRating",
  standalone: true,
  hostDirectives: [
    {
      directive: UiRating,
      inputs: [
        "debug",
        "value",
        "defaultValue",
        "max",
        "step",
        "deselectable",
        "disabled",
        "readOnly",
        "required",
        "name",
        "form",
        "loop",
        "previewOnHover",
        "getValueLabel",
        "controller",
      ],
      outputs: ["valueChange", "beforeValueChange"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'rating'",
    "[attr.data-size]": "size()",
    "[attr.data-color]": "color()",
  },
})
export class Rating {
  private readonly uiRating = inject(UiRating);
  readonly size = input<RatingSize>("medium");
  readonly color = input<RatingColor>("neutral");
  readonly items = this.uiRating.items;
  readonly state = this.uiRating.state;
}

export { UiRatingItem as RatingItem, createRatingController };
export type {
  RatingApi,
  RatingChangeOptions,
  RatingController,
  RatingItemProps,
  RatingItemState,
  RatingOptions,
  RatingPrimitive,
  RatingState,
  RatingValueChange,
  RatingValueChangeReason,
} from "@ui-sdk/angular/rating";
