import { defineComponent, h, type PropType } from "vue";
import {
  Toolbar as UiToolbar,
  ToolbarButton as UiToolbarButton,
  ToolbarGroup as UiToolbarGroup,
  ToolbarInput as UiToolbarInput,
  ToolbarLink as UiToolbarLink,
  ToolbarSeparator as UiToolbarSeparator,
  createToolbarController,
  type ToolbarApi,
  type ToolbarButtonProps,
  type ToolbarButtonState,
  type ToolbarController,
  type ToolbarGroupProps,
  type ToolbarGroupState,
  type ToolbarInputProps,
  type ToolbarInputState,
  type ToolbarLinkState,
  type ToolbarOptions,
  type ToolbarOrientation,
  type ToolbarPrimitive,
  type ToolbarSeparatorState,
  type ToolbarState,
} from "@ui-sdk/vue/toolbar";

export type FluentToolbarSize = "small" | "medium" | "large";
export type FluentToolbarButtonAppearance = "primary" | "subtle" | "transparent";

export const Toolbar = defineComponent({
  name: "FluentToolbar",
  inheritAttrs: false,
  props: {
    size: {
      type: String as PropType<FluentToolbarSize>,
      default: "medium",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiToolbar,
        {
          ...attrs,
          "data-fluent": "toolbar",
          "data-size": props.size,
          class: ["fluent-toolbar", attrs.class],
        },
        slots,
      );
  },
});

export const ToolbarButton = defineComponent({
  name: "FluentToolbarButton",
  inheritAttrs: false,
  props: {
    appearance: {
      type: String as PropType<FluentToolbarButtonAppearance>,
      default: "subtle",
    },
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        UiToolbarButton,
        {
          ...attrs,
          "data-fluent": "toolbar-button",
          "data-appearance": props.appearance,
          class: ["fluent-toolbar-button", attrs.class],
        },
        slots,
      );
  },
});

export const ToolbarLink = defineComponent({
  name: "FluentToolbarLink",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToolbarLink,
        {
          ...attrs,
          "data-fluent": "toolbar-link",
          class: ["fluent-toolbar-link", attrs.class],
        },
        slots,
      );
  },
});

export const ToolbarInput = defineComponent({
  name: "FluentToolbarInput",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToolbarInput,
        {
          ...attrs,
          "data-fluent": "toolbar-input",
          class: ["fluent-toolbar-input", attrs.class],
        },
        slots,
      );
  },
});

export const ToolbarGroup = defineComponent({
  name: "FluentToolbarGroup",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToolbarGroup,
        {
          ...attrs,
          "data-fluent": "toolbar-group",
          class: ["fluent-toolbar-group", attrs.class],
        },
        slots,
      );
  },
});

export const ToolbarDivider = defineComponent({
  name: "FluentToolbarDivider",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(
        UiToolbarSeparator,
        {
          ...attrs,
          "data-fluent": "toolbar-divider",
          class: ["fluent-toolbar-divider", attrs.class],
        },
        slots,
      );
  },
});

export const ToolbarSeparator = ToolbarDivider;

export { createToolbarController };
export type {
  ToolbarApi,
  ToolbarButtonProps,
  ToolbarButtonState,
  ToolbarController,
  ToolbarGroupProps,
  ToolbarGroupState,
  ToolbarInputProps,
  ToolbarInputState,
  ToolbarLinkState,
  ToolbarOptions,
  ToolbarOrientation,
  ToolbarPrimitive,
  ToolbarSeparatorState,
  ToolbarState,
};
