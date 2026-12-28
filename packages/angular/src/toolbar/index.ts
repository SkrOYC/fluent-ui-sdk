import { Directive, input } from "@angular/core";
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
} from "@ui-sdk/angular/toolbar";

export type FluentToolbarSize = "small" | "medium" | "large";
export type FluentToolbarButtonAppearance = "primary" | "subtle" | "transparent";

@Directive({
  selector: "[fluentToolbar]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToolbar,
      inputs: ["debug", "orientation", "loop", "disabled", "controller"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'toolbar'",
    "[attr.data-size]": "size()",
    class: "fluent-toolbar",
  },
})
export class Toolbar {
  readonly size = input<FluentToolbarSize>("medium");
}

@Directive({
  selector: "[fluentToolbarButton]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToolbarButton,
      inputs: ["disabled", "focusableWhenDisabled"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'toolbar-button'",
    "[attr.data-appearance]": "appearance()",
    class: "fluent-toolbar-button",
  },
})
export class ToolbarButton {
  readonly appearance = input<FluentToolbarButtonAppearance>("subtle");
}

@Directive({
  selector: "[fluentToolbarLink]",
  standalone: true,
  hostDirectives: [{ directive: UiToolbarLink }],
  host: {
    "[attr.data-fluent]": "'toolbar-link'",
    class: "fluent-toolbar-link",
  },
})
export class ToolbarLink {}

@Directive({
  selector: "[fluentToolbarInput]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToolbarInput,
      inputs: ["disabled", "focusableWhenDisabled"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'toolbar-input'",
    class: "fluent-toolbar-input",
  },
})
export class ToolbarInput {}

@Directive({
  selector: "[fluentToolbarGroup]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiToolbarGroup,
      inputs: ["disabled"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'toolbar-group'",
    class: "fluent-toolbar-group",
  },
})
export class ToolbarGroup {}

@Directive({
  selector: "[fluentToolbarDivider], [fluentToolbarSeparator]",
  standalone: true,
  hostDirectives: [{ directive: UiToolbarSeparator }],
  host: {
    "[attr.data-fluent]": "'toolbar-divider'",
    class: "fluent-toolbar-divider",
  },
})
export class ToolbarDivider {}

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
