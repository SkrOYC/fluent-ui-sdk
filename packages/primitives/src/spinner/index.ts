import { definePrimitive } from "@ui-sdk/core";

export type SpinnerAppearance = "primary" | "inverted";
export type SpinnerSize =
  | "extra-tiny"
  | "tiny"
  | "extra-small"
  | "small"
  | "medium"
  | "large"
  | "extra-large"
  | "huge";
export type SpinnerLabelPosition = "before" | "after" | "above" | "below";

export interface SpinnerOptions {
  appearance?: SpinnerAppearance | undefined;
  size?: SpinnerSize | undefined;
  labelPosition?: SpinnerLabelPosition | undefined;
  labeled?: boolean | undefined;
}

export interface SpinnerState {
  appearance: SpinnerAppearance;
  size: SpinnerSize;
  labelPosition: SpinnerLabelPosition;
  hasLabel: boolean;
}

export const spinner = definePrimitive({
  name: "spinner",
  options: {
    appearance: "string",
    size: "string",
    labelPosition: "string",
    labeled: "boolean",
  },
  controlled: [],
  state: (options: SpinnerOptions): SpinnerState => ({
    appearance: options.appearance ?? "primary",
    size: options.size ?? "medium",
    labelPosition: options.labelPosition ?? "after",
    hasLabel: options.labeled ?? false,
  }),
  sync: (options): Partial<SpinnerState> => {
    const next: Partial<SpinnerState> = {};
    if (options.appearance !== undefined) {
      next.appearance = options.appearance;
    }
    if (options.size !== undefined) {
      next.size = options.size;
    }
    if (options.labelPosition !== undefined) {
      next.labelPosition = options.labelPosition;
    }
    if (options.labeled !== undefined) {
      next.hasLabel = options.labeled;
    }
    return next;
  },
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      role: "progressbar",
      attrs: (state, { id }) => ({
        "aria-labelledby": state.hasLabel ? `${id}-label` : undefined,
        "data-fluent": "spinner",
        "data-appearance": state.appearance,
        "data-size": state.size,
        "data-label-position": state.labelPosition,
      }),
    }),
    track: slot({
      attrs: () => ({
        "data-fluent": "spinner-track",
        "aria-hidden": "true",
      }),
    }),
    label: slot({
      attrs: (_state, { id }) => ({
        id: `${id}-label`,
        "data-fluent": "spinner-label",
      }),
      bind: (_el, { store }) => {
        store.set({ hasLabel: true });
        return () => {
          store.set({ hasLabel: false });
        };
      },
    }),
  }),
  agent: {
    actions: [],
    shown: () => true,
  },
});
