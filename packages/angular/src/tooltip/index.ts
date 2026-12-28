import { Directive, input } from "@angular/core";
import {
  Tooltip,
  TooltipArrow as UiTooltipArrow,
  TooltipContent as UiTooltipContent,
  TooltipShortcut as UiTooltipShortcut,
  TooltipTrigger,
  createTooltipController,
} from "@ui-sdk/angular/tooltip";

export type TooltipAppearance = "normal" | "inverted";

@Directive({
  selector: "[fluentTooltipContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTooltipContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "container",
      ],
    },
  ],
  host: {
    "data-fluent": "tooltip-content",
    "[attr.data-appearance]": "appearance()",
  },
})
export class TooltipContent {
  readonly appearance = input<TooltipAppearance>("normal");
}

@Directive({
  selector: "[fluentTooltipArrow]",
  standalone: true,
  hostDirectives: [UiTooltipArrow],
  host: {
    "data-fluent": "tooltip-arrow",
  },
})
export class TooltipArrow {}

@Directive({
  selector: "[fluentTooltipShortcut]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiTooltipShortcut,
      inputs: ["shortcut"],
    },
  ],
  host: {
    "data-fluent": "tooltip-shortcut",
  },
})
export class TooltipShortcut {}

export { Tooltip, TooltipTrigger, createTooltipController };
export type {
  TooltipApi,
  TooltipArrowState,
  TooltipContentProps,
  TooltipContentState,
  TooltipController,
  TooltipOpenChange,
  TooltipOpenChangeReason,
  TooltipOptions,
  TooltipPayloadChange,
  TooltipPayloadChangeReason,
  TooltipPrimitive,
  TooltipShortcutProps,
  TooltipShortcutState,
  TooltipTriggerProps,
  TooltipTriggerState,
} from "@ui-sdk/angular/tooltip";
