import {
  Toolbar as UiToolbar,
  ToolbarButton as UiToolbarButton,
  ToolbarGroup as UiToolbarGroup,
  ToolbarInput as UiToolbarInput,
  ToolbarLink as UiToolbarLink,
  ToolbarSeparator as UiToolbarSeparator,
  createToolbarController,
  type ToolbarApi,
  type ToolbarButtonProps as UiToolbarButtonProps,
  type ToolbarButtonState,
  type ToolbarController,
  type ToolbarGroupProps as UiToolbarGroupProps,
  type ToolbarGroupState,
  type ToolbarInputProps as UiToolbarInputProps,
  type ToolbarInputState,
  type ToolbarLinkState,
  type ToolbarOptions,
  type ToolbarOrientation,
  type ToolbarPrimitive,
  type ToolbarSeparatorState,
  type ToolbarState,
} from "@ui-sdk/solid/toolbar";
import { omit, type ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";
import { mergeClass } from "../internal/index.js";

export type FluentToolbarSize = "small" | "medium" | "large";
export type FluentToolbarButtonAppearance = "primary" | "subtle" | "transparent";

export type ToolbarProps = ComponentProps<typeof UiToolbar> & {
  size?: FluentToolbarSize;
};

export function Toolbar(props: ToolbarProps): JSX.Element {
  const rest = omit(props, "size", "class");
  return (
    <UiToolbar
      {...rest}
      data-fluent="toolbar"
      data-size={props.size ?? "medium"}
      class={mergeClass("fluent-toolbar", props.class)}
    />
  );
}

export type ToolbarButtonProps = ComponentProps<typeof UiToolbarButton> & {
  appearance?: FluentToolbarButtonAppearance;
};

export function ToolbarButton(props: ToolbarButtonProps): JSX.Element {
  const rest = omit(props, "appearance", "class");
  return (
    <UiToolbarButton
      {...rest}
      data-fluent="toolbar-button"
      data-appearance={props.appearance ?? "subtle"}
      class={mergeClass("fluent-toolbar-button", props.class)}
    />
  );
}

export type ToolbarLinkProps = ComponentProps<typeof UiToolbarLink>;

export function ToolbarLink(props: ToolbarLinkProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiToolbarLink
      {...rest}
      data-fluent="toolbar-link"
      class={mergeClass("fluent-toolbar-link", props.class)}
    />
  );
}

export type ToolbarInputProps = ComponentProps<typeof UiToolbarInput>;

export function ToolbarInput(props: ToolbarInputProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiToolbarInput
      {...rest}
      data-fluent="toolbar-input"
      class={mergeClass("fluent-toolbar-input", props.class)}
    />
  );
}

export type ToolbarGroupProps = ComponentProps<typeof UiToolbarGroup>;

export function ToolbarGroup(props: ToolbarGroupProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiToolbarGroup
      {...rest}
      data-fluent="toolbar-group"
      class={mergeClass("fluent-toolbar-group", props.class)}
    />
  );
}

export type ToolbarDividerProps = ComponentProps<typeof UiToolbarSeparator>;

export function ToolbarDivider(props: ToolbarDividerProps): JSX.Element {
  const rest = omit(props, "class");
  return (
    <UiToolbarSeparator
      {...rest}
      data-fluent="toolbar-divider"
      class={mergeClass("fluent-toolbar-divider", props.class)}
    />
  );
}

export const ToolbarSeparator = ToolbarDivider;

export { createToolbarController };
export type {
  ToolbarApi,
  ToolbarButtonState,
  ToolbarController,
  ToolbarGroupState,
  ToolbarInputState,
  ToolbarLinkState,
  ToolbarOptions,
  ToolbarOrientation,
  ToolbarPrimitive,
  ToolbarSeparatorState,
  ToolbarState,
  UiToolbarButtonProps,
  UiToolbarGroupProps,
  UiToolbarInputProps,
};
