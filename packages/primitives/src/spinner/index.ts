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
  labeled: boolean | undefined;
  labelMounted: boolean;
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
    labeled: options.labeled,
    labelMounted: false,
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
      next.labeled = options.labeled;
    }
    return next;
  },
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      role: "progressbar",
      attrs: (state, { id }) => {
        const hasLabel = state.labeled ?? state.labelMounted;
        return {
          "aria-labelledby": hasLabel ? `${id}-label` : undefined,
          "aria-label": hasLabel ? undefined : "Loading",
          "data-fluent": "spinner",
          "data-appearance": state.appearance,
          "data-size": state.size,
          "data-label-position": state.labelPosition,
        };
      },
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
        store.set({ labelMounted: true });
        return () => {
          store.set({ labelMounted: false });
        };
      },
    }),
  }),
  agent: {
    actions: [],
    shown: () => true,
  },
});
