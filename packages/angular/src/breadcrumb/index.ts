import { booleanAttribute, Directive, inject, input } from "@angular/core";
import {
  breadcrumb,
  type BreadcrumbFocusMode,
  type BreadcrumbSize,
} from "@fluent-ui-sdk/primitives/breadcrumb";
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive";

@Directive({
  selector: "[fluentBreadcrumb]",
  exportAs: "fluentBreadcrumb",
})
export class Breadcrumb {
  readonly size = input<BreadcrumbSize>("medium");
  readonly focusMode = input<BreadcrumbFocusMode>("tab");
  readonly label = input<string>("Breadcrumb");

  readonly handle = usePrimitive(breadcrumb, () => ({
    size: this.size(),
    focusMode: this.focusMode(),
    label: this.label(),
  }));

  readonly state = usePart(this.handle, "root").state;
}

@Directive({
  selector: "[fluentBreadcrumbList]",
  exportAs: "fluentBreadcrumbList",
})
export class BreadcrumbList {
  readonly state = usePart(inject(Breadcrumb).handle, "list").state;
}

@Directive({
  selector: "[fluentBreadcrumbItem]",
  exportAs: "fluentBreadcrumbItem",
})
export class BreadcrumbItem {
  readonly state = usePart(inject(Breadcrumb).handle, "item").state;
}

@Directive({
  selector: "[fluentBreadcrumbButton]",
  exportAs: "fluentBreadcrumbButton",
})
export class BreadcrumbButton {
  readonly current = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly state = usePart(inject(Breadcrumb).handle, "button", () => ({
    current: this.current(),
    disabled: this.disabled(),
  })).state;
}

@Directive({
  selector: "[fluentBreadcrumbDivider]",
  exportAs: "fluentBreadcrumbDivider",
})
export class BreadcrumbDivider {
  readonly state = usePart(inject(Breadcrumb).handle, "divider").state;
}

export type {
  BreadcrumbFocusMode,
  BreadcrumbOptions,
  BreadcrumbSize,
  BreadcrumbState,
} from "@fluent-ui-sdk/primitives/breadcrumb";
