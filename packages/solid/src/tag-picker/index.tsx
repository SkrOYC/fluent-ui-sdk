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
} from "@ui-sdk/solid/token-input";
import type { JSX } from "@solidjs/web";
import { omit, type ComponentProps } from "solid-js";

export type TagPickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TagPickerSize = "medium" | "large" | "extra-large";
export type TagPickerTagAppearance = "filled" | "outline" | "brand";
export type TagPickerTagShape = "rounded" | "circular";

export type TagPickerProps = ComponentProps<typeof UiTokenInput>;

export function TagPicker(props: TagPickerProps): JSX.Element {
  return <UiTokenInput {...props} />;
}

export type TagPickerControlProps = ComponentProps<typeof UiTokenInputEditor> & {
  appearance?: TagPickerAppearance;
  size?: TagPickerSize;
};

export function TagPickerControl(props: TagPickerControlProps): JSX.Element {
  const rest = omit(props, "appearance", "size");
  return (
    <UiTokenInputEditor
      {...rest}
      data-fluent="tag-picker-control"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
    />
  );
}

export type TagPickerTagProps = ComponentProps<typeof UiTokenInputToken> & {
  appearance?: TagPickerTagAppearance;
  shape?: TagPickerTagShape;
};

export function TagPickerTag(props: TagPickerTagProps): JSX.Element {
  const rest = omit(props, "appearance", "shape");
  return (
    <UiTokenInputToken
      {...rest}
      data-fluent="tag-picker-tag"
      data-appearance={props.appearance ?? "filled"}
      data-shape={props.shape ?? "rounded"}
    />
  );
}

export type TagPickerTagRemoveProps = ComponentProps<typeof UiTokenInputTokenRemove>;

export function TagPickerTagRemove(props: TagPickerTagRemoveProps): JSX.Element {
  return <UiTokenInputTokenRemove {...props} data-fluent="tag-picker-tag-remove" />;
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
