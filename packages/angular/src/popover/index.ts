import { Directive, input } from "@angular/core";
import {
  Popover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverShortcut,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from "@ui-sdk/angular/popover";

export type PopoverAppearance = "default" | "brand" | "inverted";
export type PopoverSize = "small" | "medium" | "large";

@Directive({
  selector: "[fluentPopoverContent]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiPopoverContent,
      inputs: [
        "side",
        "align",
        "sideOffset",
        "alignOffset",
        "collisionPadding",
        "arrowPadding",
        "anchor",
        "initialFocus",
        "finalFocus",
        "keepMounted",
        "inline",
        "container",
      ],
    },
  ],
  host: {
    "data-fluent": "popover-content",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class PopoverContent {
  readonly appearance = input<PopoverAppearance>("default");
  readonly size = input<PopoverSize>("medium");
}

@Directive({
  selector: "[fluentPopoverArrow]",
  standalone: true,
  hostDirectives: [UiPopoverArrow],
  host: {
    "data-fluent": "popover-arrow",
  },
})
export class PopoverArrow {}

@Directive({
  selector: "[fluentPopoverTitle]",
  standalone: true,
  hostDirectives: [UiPopoverTitle],
  host: {
    "data-fluent": "popover-title",
  },
})
export class PopoverTitle {}

@Directive({
  selector: "[fluentPopoverDescription]",
  standalone: true,
  hostDirectives: [UiPopoverDescription],
  host: {
    "data-fluent": "popover-description",
  },
})
export class PopoverDescription {}

@Directive({
  selector: "[fluentPopoverClose]",
  standalone: true,
  hostDirectives: [UiPopoverClose],
  host: {
    "data-fluent": "popover-close",
  },
})
export class PopoverClose {}

export { Popover, PopoverShortcut, PopoverTrigger, createPopoverController };
export type {
  PopoverApi,
  PopoverArrowState,
  PopoverContentProps,
  PopoverContentState,
  PopoverController,
  PopoverDismissReason,
  PopoverFinalFocus,
  PopoverInitialFocus,
  PopoverOpenChange,
  PopoverOpenChangeReason,
  PopoverOptions,
  PopoverPayloadChange,
  PopoverPayloadChangeReason,
  PopoverPrimitive,
  PopoverShortcutProps,
  PopoverShortcutState,
  PopoverTriggerProps,
  PopoverTriggerState,
} from "@ui-sdk/angular/popover";
