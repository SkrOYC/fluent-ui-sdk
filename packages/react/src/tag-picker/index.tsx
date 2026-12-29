"use client";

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
} from "@ui-sdk/react/token-input";
import type { ComponentProps } from "react";

export type TagPickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TagPickerSize = "medium" | "large" | "extra-large";
export type TagPickerTagAppearance = "filled" | "outline" | "brand";
export type TagPickerTagShape = "rounded" | "circular";

export type TagPickerProps = ComponentProps<typeof UiTokenInput>;

export function TagPicker(props: TagPickerProps) {
  return <UiTokenInput {...props} />;
}

export type TagPickerControlProps = ComponentProps<typeof UiTokenInputEditor> & {
  appearance?: TagPickerAppearance;
  size?: TagPickerSize;
};

export function TagPickerControl({
  appearance = "outline",
  size = "medium",
  ...rest
}: TagPickerControlProps) {
  return (
    <UiTokenInputEditor
      data-fluent="tag-picker-control"
      data-appearance={appearance}
      data-size={size}
      {...rest}
    />
  );
}

export type TagPickerTagProps = ComponentProps<typeof UiTokenInputToken> & {
  appearance?: TagPickerTagAppearance;
  shape?: TagPickerTagShape;
};

export function TagPickerTag({
  appearance = "filled",
  shape = "rounded",
  ...rest
}: TagPickerTagProps) {
  return (
    <UiTokenInputToken
      data-fluent="tag-picker-tag"
      data-appearance={appearance}
      data-shape={shape}
      {...rest}
    />
  );
}

export type TagPickerTagRemoveProps = ComponentProps<typeof UiTokenInputTokenRemove>;

export function TagPickerTagRemove(props: TagPickerTagRemoveProps) {
  return <UiTokenInputTokenRemove data-fluent="tag-picker-tag-remove" {...props} />;
}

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
