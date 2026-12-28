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
import type { ComponentProps } from "solid-js";
import type { JSX } from "@solidjs/web";

function mergeClass<S>(
  base: string,
  cls: JSX.ClassValue | ((state: S) => JSX.ClassValue) | undefined,
): JSX.ClassValue | ((state: S) => JSX.ClassValue) {
  if (typeof cls === "function") {
    return (state: S) => [base, cls(state)];
  }
  return [base, cls];
}

export type FluentToolbarSize = "small" | "medium" | "large";
export type FluentToolbarButtonAppearance = "primary" | "subtle" | "transparent";

export type ToolbarProps = ComponentProps<typeof UiToolbar> & {
  size?: FluentToolbarSize;
};

export function Toolbar(props: ToolbarProps): JSX.Element {
  return (
    <UiToolbar
      data-fluent="toolbar"
      data-size={props.size ?? "medium"}
      class={mergeClass("fluent-toolbar", props.class)}
      {...props}
    />
  );
}

export type ToolbarButtonProps = ComponentProps<typeof UiToolbarButton> & {
  appearance?: FluentToolbarButtonAppearance;
};

export function ToolbarButton(props: ToolbarButtonProps): JSX.Element {
  return (
    <UiToolbarButton
      data-fluent="toolbar-button"
      data-appearance={props.appearance ?? "subtle"}
      class={mergeClass("fluent-toolbar-button", props.class)}
      {...props}
    />
  );
}

export type ToolbarLinkProps = ComponentProps<typeof UiToolbarLink>;

export function ToolbarLink(props: ToolbarLinkProps): JSX.Element {
  return (
    <UiToolbarLink
      data-fluent="toolbar-link"
      class={mergeClass("fluent-toolbar-link", props.class)}
      {...props}
    />
  );
}

export type ToolbarInputProps = ComponentProps<typeof UiToolbarInput>;

export function ToolbarInput(props: ToolbarInputProps): JSX.Element {
  return (
    <UiToolbarInput
      data-fluent="toolbar-input"
      class={mergeClass("fluent-toolbar-input", props.class)}
      {...props}
    />
  );
}

export type ToolbarGroupProps = ComponentProps<typeof UiToolbarGroup>;

export function ToolbarGroup(props: ToolbarGroupProps): JSX.Element {
  return (
    <UiToolbarGroup
      data-fluent="toolbar-group"
      class={mergeClass("fluent-toolbar-group", props.class)}
      {...props}
    />
  );
}

export type ToolbarDividerProps = ComponentProps<typeof UiToolbarSeparator>;

export function ToolbarDivider(props: ToolbarDividerProps): JSX.Element {
  return (
    <UiToolbarSeparator
      data-fluent="toolbar-divider"
      class={mergeClass("fluent-toolbar-divider", props.class)}
      {...props}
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
