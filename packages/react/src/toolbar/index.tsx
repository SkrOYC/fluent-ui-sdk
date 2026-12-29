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
import { mergeClass } from "../internal/index.js";

export type FluentToolbarSize = "small" | "medium" | "large";
export type FluentToolbarButtonAppearance = "primary" | "subtle" | "transparent";

export type ToolbarProps = React.ComponentProps<typeof UiToolbar> & {
  size?: FluentToolbarSize;
};

export function Toolbar({ size = "medium", className, ...props }: ToolbarProps) {
  return (
    <UiToolbar
      {...props}
      data-fluent="toolbar"
      data-size={size}
      className={mergeClass("fluent-toolbar", className)}
    />
  );
}

export type ToolbarButtonProps = React.ComponentProps<typeof UiToolbarButton> & {
  appearance?: FluentToolbarButtonAppearance;
};

export function ToolbarButton({ appearance = "subtle", className, ...props }: ToolbarButtonProps) {
  return (
    <UiToolbarButton
      {...props}
      data-fluent="toolbar-button"
      data-appearance={appearance}
      className={mergeClass("fluent-toolbar-button", className)}
    />
  );
}

export type ToolbarLinkProps = React.ComponentProps<typeof UiToolbarLink>;

export function ToolbarLink({ className, ...props }: ToolbarLinkProps) {
  return (
    <UiToolbarLink
      {...props}
      data-fluent="toolbar-link"
      className={mergeClass("fluent-toolbar-link", className)}
    />
  );
}

export type ToolbarInputProps = React.ComponentProps<typeof UiToolbarInput>;

export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <UiToolbarInput
      {...props}
      data-fluent="toolbar-input"
      className={mergeClass("fluent-toolbar-input", className)}
    />
  );
}

export type ToolbarGroupProps = React.ComponentProps<typeof UiToolbarGroup>;

export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <UiToolbarGroup
      {...props}
      data-fluent="toolbar-group"
      className={mergeClass("fluent-toolbar-group", className)}
    />
  );
}

export type ToolbarDividerProps = React.ComponentProps<typeof UiToolbarSeparator>;

export function ToolbarDivider({ className, ...props }: ToolbarDividerProps) {
  return (
    <UiToolbarSeparator
      {...props}
      data-fluent="toolbar-divider"
      className={mergeClass("fluent-toolbar-divider", className)}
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
