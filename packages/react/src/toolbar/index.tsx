"use client";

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

function mergeClass<S>(
  base: string,
  cls: string | ((state: S) => string | undefined) | undefined,
): string | ((state: S) => string) {
  if (typeof cls === "function") {
    return (state: S) => {
      const extra = cls(state);
      return extra ? `${base} ${extra}` : base;
    };
  }
  return cls ? `${base} ${cls}` : base;
}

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
      className={mergeClass("fluent-toolbar", className)}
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
      className={mergeClass("fluent-toolbar-button", className)}
      {...props}
    />
  );
}

export type ToolbarLinkProps = React.ComponentProps<typeof UiToolbarLink>;

export function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return (
    <UiToolbarLink
      data-fluent="toolbar-link"
      className={mergeClass("fluent-toolbar-link", className)}
      {...props}
    />
  );
}

export type ToolbarInputProps = React.ComponentProps<typeof UiToolbarInput>;

export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <UiToolbarInput
      data-fluent="toolbar-input"
      className={mergeClass("fluent-toolbar-input", className)}
      {...props}
    />
  );
}

export type ToolbarGroupProps = React.ComponentProps<typeof UiToolbarGroup>;

export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <UiToolbarGroup
      data-fluent="toolbar-group"
      className={mergeClass("fluent-toolbar-group", className)}
      {...props}
    />
  );
}

export type ToolbarDividerProps = React.ComponentProps<typeof UiToolbarSeparator>;

export function ToolbarDivider({ className, ...props }: ToolbarDividerProps) {
  return (
    <UiToolbarSeparator
      data-fluent="toolbar-divider"
      className={mergeClass("fluent-toolbar-divider", className)}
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
