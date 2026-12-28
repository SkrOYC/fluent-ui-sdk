import { defineComponent, h, type PropType } from "vue";
import { Textarea as UiTextarea, createInputController } from "@ui-sdk/vue/textarea";

export type TextareaAppearance =
  | "outline"
  | "filled-darker"
  | "filled-lighter"
  | "filled-darker-shadow"
  | "filled-lighter-shadow";
export type TextareaSize = "small" | "medium" | "large";
export type TextareaResize = "none" | "horizontal" | "vertical" | "both";

export const Textarea = defineComponent({
  name: "FluentTextarea",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<TextareaAppearance>,
      default: "outline",
    },
    size: {
      type: String as PropType<TextareaSize>,
      default: "medium",
    },
    resize: {
      type: String as PropType<TextareaResize>,
      default: "none",
    },
  },
  setup(props, { attrs }) {
    return () =>
      h(UiTextarea, {
        ...attrs,
        "data-fluent": "textarea",
        "data-appearance": props.appearance,
        "data-size": props.size,
        "data-resize": props.resize,
      });
  },
});

export { createInputController };
export type {
  InputController,
  TextareaOptions,
  TextareaPrimitive,
  TextareaState,
  TextareaSubmitDetails,
} from "@ui-sdk/vue/textarea";
