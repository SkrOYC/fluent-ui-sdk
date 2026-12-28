"use client";

import { spinner } from "@fluent-ui-sdk/primitives/spinner";
import { createParts } from "@ui-sdk/react/primitive";

const {
  Root: Spinner,
  Track: SpinnerTrack,
  Label: SpinnerLabel,
} = createParts(spinner, {
  root: "div",
  track: "span",
  label: "span",
});

export { Spinner, SpinnerLabel, SpinnerTrack };
export type {
  SpinnerAppearance,
  SpinnerLabelPosition,
  SpinnerOptions,
  SpinnerSize,
} from "@fluent-ui-sdk/primitives/spinner";
