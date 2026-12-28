import {
  TokenInput as UiTokenInput,
  TokenInputEditor as UiTokenInputEditor,
  TokenInputToken as UiTokenInputToken,
  TokenInputTokenRemove as UiTokenInputTokenRemove,
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
} from "@ui-sdk/vue/token-input";
import { defineComponent, h, type PropType } from "vue";

export type TagPickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TagPickerSize = "medium" | "large" | "extra-large";
export type TagPickerTagAppearance = "filled" | "outline" | "brand";
export type TagPickerTagShape = "rounded" | "circular";

export const TagPicker = UiTokenInput;

export const TagPickerControl = defineComponent({
  name: "FluentTagPickerControl",
  inheritAttrs: false,
  props: {
    appearance: { type: String as PropType<TagPickerAppearance>, default: "outline" },
    size: { type: String as PropType<TagPickerSize>, default: "medium" },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTokenInputEditor,
        {
          ...attrs,
          "data-fluent": "tag-picker-control",
          "data-appearance": props.appearance,
          "data-size": props.size,
        },
        slots,
      );
  },
});

export const TagPickerTag = defineComponent({
  name: "FluentTagPickerTag",
  inheritAttrs: false,
  props: {
    appearance: { type: String as PropType<TagPickerTagAppearance>, default: "filled" },
    shape: { type: String as PropType<TagPickerTagShape>, default: "rounded" },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiTokenInputToken,
        {
          ...attrs,
          "data-fluent": "tag-picker-tag",
          "data-appearance": props.appearance,
          "data-shape": props.shape,
        },
        slots,
      );
  },
});

export const TagPickerTagRemove = defineComponent({
  name: "FluentTagPickerTagRemove",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(UiTokenInputTokenRemove, { ...attrs, "data-fluent": "tag-picker-tag-remove" }, slots);
  },
});

export { createTokenInputController, defaultCodec, fromText, toLabel, toText };
export type {
  TextEditorAdapter,
  TextRange,
  Token,
  TokenCodec,
  TokenDeletion,
  TokenInputApi,
  TokenInputChangeOptions,
  TokenInputController,
  TokenInputEditorProps,
  TokenInputEditorState,
  TokenInputOptions,
  TokenInputPrimitive,
  TokenInputSubmitDetails,
  TokenInputTokenProps,
  TokenInputTokenState,
  TokenInputValue,
  TokenInputValueChangeDetails,
  TokenInputValueChangeReason,
  TokenInsert,
  UndoStackOptions,
} from "@ui-sdk/core/token-input";
