import { defineComponent, h, type PropType } from "vue";
import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
  createColorPickerController,
} from "@ui-sdk/vue/color-picker";

export type SwatchPickerSize = "extra-small" | "small" | "medium" | "large";
export type SwatchPickerShape = "square" | "rounded" | "circular";
export type SwatchPickerLayout = "row" | "grid";

export const SwatchPicker = defineComponent({
  name: "FluentSwatchPicker",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<SwatchPickerSize>,
      default: "medium",
    },
    shape: {
      type: String as PropType<SwatchPickerShape>,
      default: "rounded",
    },
    layout: {
      type: String as PropType<SwatchPickerLayout>,
      default: "row",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        ColorPicker,
        {
          ...attrs,
          "data-fluent": "swatch-picker",
          "data-size": props.size,
          "data-shape": props.shape,
          "data-layout": props.layout,
          class: ["fluent-swatch-picker", attrs.class],
        },
        slots,
      );
  },
});

export const SwatchPickerGroup = defineComponent({
  name: "FluentSwatchPickerGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        ColorPickerSwatches,
        {
          ...attrs,
          "data-fluent": "swatch-picker-group",
          class: ["fluent-swatch-picker-group", attrs.class],
        },
        slots,
      );
  },
});

export const ColorSwatch = defineComponent({
  name: "FluentColorSwatch",
  inheritAttrs: false,
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        ColorPickerSwatchItem,
        {
          ...attrs,
          value: props.value,
          "data-fluent": "swatch-picker-swatch",
          class: ["fluent-color-swatch", attrs.class],
        },
        slots,
      );
  },
});

export const SwatchPickerPreview = defineComponent({
  name: "FluentSwatchPickerPreview",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        ColorPickerSwatch,
        {
          ...attrs,
          "data-fluent": "swatch-picker-preview",
          class: ["fluent-swatch-picker-preview", attrs.class],
        },
        slots,
      );
  },
});

export const SwatchPickerInput = defineComponent({
  name: "FluentSwatchPickerInput",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        ColorPickerInput,
        {
          ...attrs,
          "data-fluent": "swatch-picker-input",
          class: ["fluent-swatch-picker-input", attrs.class],
        },
        slots,
      );
  },
});

export { createColorPickerController as createSwatchPickerController };
export type {
  Color,
  ColorChannel,
  ColorFormat,
  ColorGamut,
  ColorPickerApi,
  ColorPickerController,
  ColorPickerOptions,
  ColorPickerSpace,
  ColorPickerState,
  ColorPickerSwatchItemProps,
  ColorPickerSwatchItemState,
  ColorPickerValueChangeDetails,
  ColorPickerValueCommitDetails,
} from "@ui-sdk/vue/color-picker";
