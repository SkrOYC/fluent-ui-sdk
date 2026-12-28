import { Directive, input } from "@angular/core";
import {
  TokenInput as UiTokenInput,
  TokenInputEditor as UiTokenInputEditor,
  TokenInputToken as UiTokenInputToken,
  TokenInputTokenDef as UiTokenInputTokenDef,
  TokenInputTokenRemove as UiTokenInputTokenRemove,
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
} from "@ui-sdk/angular/token-input";

export type TagPickerAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";
export type TagPickerSize = "medium" | "large" | "extra-large";
export type TagPickerTagAppearance = "filled" | "outline" | "brand";
export type TagPickerTagShape = "rounded" | "circular";

@Directive({
  selector: "[fluentTagPicker]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTokenInput,
      inputs: [
        "debug",
        "value",
        "defaultValue",
        "submitShortcut",
        "tokenDeletion",
        "copy",
        "codec",
        "getTokenDescription",
        "history",
        "disabled",
        "readOnly",
        "required",
        "name",
        "form",
        "controller",
      ],
      outputs: ["submit", "valueChange", "beforeValueChange"],
    },
  ],
})
export class TagPicker {}

@Directive({
  selector: "[fluentTagPickerControl]",
  standalone: true,
  hostDirectives: [{ directive: UiTokenInputEditor, inputs: ["placeholder"] }],
  host: {
    "data-fluent": "tag-picker-control",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class TagPickerControl {
  readonly appearance = input<TagPickerAppearance>("outline");
  readonly size = input<TagPickerSize>("medium");
}

@Directive({
  selector: "[fluentTagPickerTag]",
  standalone: true,
  hostDirectives: [UiTokenInputToken],
  host: {
    "data-fluent": "tag-picker-tag",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-shape]": "shape()",
  },
})
export class TagPickerTag {
  readonly appearance = input<TagPickerTagAppearance>("filled");
  readonly shape = input<TagPickerTagShape>("rounded");
}

@Directive({
  selector: "[fluentTagPickerTagRemove]",
  standalone: true,
  hostDirectives: [UiTokenInputTokenRemove],
  host: {
    "data-fluent": "tag-picker-tag-remove",
  },
})
export class TagPickerTagRemove {}

export {
  UiTokenInputTokenDef as TagPickerTagDef,
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
};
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
export type { TokenInputSubmit, TokenInputValueChange } from "@ui-sdk/angular/token-input";
