import { spinner } from "@fluent-ui-sdk/primitives/spinner";
import { createParts } from "@ui-sdk/vue/primitive";
import type { Component } from "vue";

const parts = createParts(spinner, {
  root: "div",
  track: "span",
  label: "span",
});

export const Spinner: Component = parts.Root;
export const SpinnerTrack: Component = parts.Track;
export const SpinnerLabel: Component = parts.Label;

export type {
  SpinnerAppearance,
  SpinnerLabelPosition,
  SpinnerOptions,
  SpinnerSize,
} from "@fluent-ui-sdk/primitives/spinner";
