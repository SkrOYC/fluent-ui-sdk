import { Textarea as UiTextarea, createInputController } from "@ui-sdk/solid/textarea";
import { omit, type ComponentProps } from "solid-js";

export type TextareaAppearance =
  | "outline"
  | "filled-darker"
  | "filled-lighter"
  | "filled-darker-shadow"
  | "filled-lighter-shadow";
export type TextareaSize = "small" | "medium" | "large";
export type TextareaResize = "none" | "horizontal" | "vertical" | "both";

export type TextareaProps = ComponentProps<typeof UiTextarea> & {
  appearance?: TextareaAppearance;
  size?: TextareaSize;
  resize?: TextareaResize;
};

export function Textarea(props: TextareaProps) {
  const rest = omit(props, "appearance", "size", "resize");
  return (
    <UiTextarea
      {...rest}
      data-fluent="textarea"
      data-appearance={props.appearance ?? "outline"}
      data-size={props.size ?? "medium"}
      data-resize={props.resize ?? "none"}
    />
  );
}

export { createInputController };
export type {
  InputController,
  TextareaOptions,
  TextareaPrimitive,
  TextareaState,
  TextareaSubmitDetails,
} from "@ui-sdk/solid/textarea";
