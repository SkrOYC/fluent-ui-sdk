import * as React from "react";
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
} from "@ui-sdk/react/toolbar";

export type FluentToolbarSize = "small" | "medium" | "large";
export type FluentToolbarButtonAppearance = "primary" | "subtle" | "transparent";

export type ToolbarProps = React.ComponentProps<typeof UiToolbar> & {
  size?: FluentToolbarSize;
};

export function Toolbar({ size = "medium", className, ...props }: ToolbarProps) {
  return (
    <UiToolbar
      data-fluent="toolbar"
      data-size={size}
      className={className ? `fluent-toolbar ${className}` : "fluent-toolbar"}
      {...props}
    />
  );
}

export type ToolbarButtonProps = React.ComponentProps<typeof UiToolbarButton> & {
  appearance?: FluentToolbarButtonAppearance;
};

export function ToolbarButton({ appearance = "subtle", className, ...props }: ToolbarButtonProps) {
  return (
    <UiToolbarButton
      data-fluent="toolbar-button"
      data-appearance={appearance}
      className={className ? `fluent-toolbar-button ${className}` : "fluent-toolbar-button"}
      {...props}
    />
  );
}

export type ToolbarLinkProps = React.ComponentProps<typeof UiToolbarLink>;

export function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return (
    <UiToolbarLink
      data-fluent="toolbar-link"
      className={className ? `fluent-toolbar-link ${className}` : "fluent-toolbar-link"}
      {...props}
    />
  );
}

export type ToolbarInputProps = React.ComponentProps<typeof UiToolbarInput>;

export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <UiToolbarInput
      data-fluent="toolbar-input"
      className={className ? `fluent-toolbar-input ${className}` : "fluent-toolbar-input"}
      {...props}
    />
  );
}

export type ToolbarGroupProps = React.ComponentProps<typeof UiToolbarGroup>;

export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <UiToolbarGroup
      data-fluent="toolbar-group"
      className={className ? `fluent-toolbar-group ${className}` : "fluent-toolbar-group"}
      {...props}
    />
  );
}

export type ToolbarDividerProps = React.ComponentProps<typeof UiToolbarSeparator>;

export function ToolbarDivider({ className, ...props }: ToolbarDividerProps) {
  return (
    <UiToolbarSeparator
      data-fluent="toolbar-divider"
      className={className ? `fluent-toolbar-divider ${className}` : "fluent-toolbar-divider"}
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
