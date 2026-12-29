import { spinner } from "@fluent-ui-sdk/primitives/spinner";
import { createParts } from "@ui-sdk/web";

const parts = createParts(spinner, {
  root: "fluent-spinner",
  track: "fluent-spinner-track",
  label: "fluent-spinner-label",
});

export const Spinner = parts.Root;
export const SpinnerTrack = parts.Track;
export const SpinnerLabel = parts.Label;

export type {
  SpinnerAppearance,
  SpinnerLabelPosition,
  SpinnerOptions,
  SpinnerSize,
} from "@fluent-ui-sdk/primitives/spinner";
