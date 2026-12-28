import { Directive, input } from "@angular/core";
import {
  Popover as TeachingPopover,
  PopoverArrow as UiPopoverArrow,
  PopoverClose as UiPopoverClose,
  PopoverContent as UiPopoverContent,
  PopoverDescription as UiPopoverDescription,
  PopoverShortcut as TeachingPopoverShortcut,
  PopoverTitle as UiPopoverTitle,
  PopoverTrigger as TeachingPopoverTrigger,
  createPopoverController as createTeachingPopoverController,
} from "@ui-sdk/angular/popover";

export type TeachingPopoverAppearance = "default" | "brand";
export type TeachingPopoverSize = "small" | "medium" | "large";
export type TeachingPopoverFooterLayout = "horizontal" | "vertical";

@Directive({
  selector: "[fluentTeachingPopoverSurface]",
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
    "data-fluent": "teaching-popover-surface",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-size]": "size()",
  },
})
export class TeachingPopoverSurface {
  readonly appearance = input<TeachingPopoverAppearance>("default");
  readonly size = input<TeachingPopoverSize>("medium");
}

@Directive({
  selector: "[fluentTeachingPopoverHeader]",
  standalone: true,
  host: {
    "data-fluent": "teaching-popover-header",
  },
})
export class TeachingPopoverHeader {}

@Directive({
  selector: "[fluentTeachingPopoverTitle]",
  standalone: true,
  hostDirectives: [UiPopoverTitle],
  host: {
    "data-fluent": "teaching-popover-title",
  },
})
export class TeachingPopoverTitle {}

@Directive({
  selector: "[fluentTeachingPopoverBody]",
  standalone: true,
  hostDirectives: [UiPopoverDescription],
  host: {
    "data-fluent": "teaching-popover-body",
  },
})
export class TeachingPopoverBody {}

@Directive({
  selector: "[fluentTeachingPopoverFooter]",
  standalone: true,
  host: {
    "data-fluent": "teaching-popover-footer",
    "[attr.data-layout]": "layout()",
  },
})
export class TeachingPopoverFooter {
  readonly layout = input<TeachingPopoverFooterLayout>("horizontal");
}

@Directive({
  selector: "[fluentTeachingPopoverClose]",
  standalone: true,
  hostDirectives: [UiPopoverClose],
  host: {
    "data-fluent": "teaching-popover-close",
  },
})
export class TeachingPopoverClose {}

@Directive({
  selector: "[fluentTeachingPopoverArrow]",
  standalone: true,
  hostDirectives: [UiPopoverArrow],
  host: {
    "data-fluent": "teaching-popover-arrow",
  },
})
export class TeachingPopoverArrow {}

export {
  TeachingPopover,
  TeachingPopoverShortcut,
  TeachingPopoverTrigger,
  createTeachingPopoverController,
};
export type {
  PopoverApi as TeachingPopoverApi,
  PopoverArrowState as TeachingPopoverArrowState,
  PopoverContentProps as TeachingPopoverSurfaceProps,
  PopoverContentState as TeachingPopoverSurfaceState,
  PopoverController as TeachingPopoverController,
  PopoverDismissReason as TeachingPopoverDismissReason,
  PopoverFinalFocus as TeachingPopoverFinalFocus,
  PopoverInitialFocus as TeachingPopoverInitialFocus,
  PopoverOpenChange as TeachingPopoverOpenChange,
  PopoverOpenChangeReason as TeachingPopoverOpenChangeReason,
  PopoverOptions as TeachingPopoverOptions,
  PopoverPayloadChange as TeachingPopoverPayloadChange,
  PopoverPayloadChangeReason as TeachingPopoverPayloadChangeReason,
  PopoverPrimitive as TeachingPopoverPrimitive,
  PopoverShortcutProps as TeachingPopoverShortcutProps,
  PopoverShortcutState as TeachingPopoverShortcutState,
  PopoverTriggerProps as TeachingPopoverTriggerProps,
  PopoverTriggerState as TeachingPopoverTriggerState,
} from "@ui-sdk/angular/popover";
