import { Directive, inject, input } from "@angular/core";
import {
  badge,
  type BadgeAppearance,
  type BadgeColor,
  type BadgeIconPosition,
  type BadgeShape,
  type BadgeSize,
} from "@fluent-ui-sdk/primitives/badge";
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive";

@Directive({
  selector: "[fluentBadge]",
  exportAs: "fluentBadge",
})
export class Badge {
  readonly appearance = input<BadgeAppearance>("filled");
  readonly color = input<BadgeColor>("brand");
  readonly shape = input<BadgeShape>("circular");
  readonly size = input<BadgeSize>("medium");
  readonly iconPosition = input<BadgeIconPosition>("before");

  readonly handle = usePrimitive(badge, () => ({
    appearance: this.appearance(),
    color: this.color(),
    shape: this.shape(),
    size: this.size(),
    iconPosition: this.iconPosition(),
  }));

  readonly state = usePart(this.handle, "root").state;
}

@Directive({
  selector: "[fluentBadgeIcon]",
  exportAs: "fluentBadgeIcon",
})
export class BadgeIcon {
  readonly state = usePart(inject(Badge).handle, "icon").state;
}

export type {
  BadgeAppearance,
  BadgeColor,
  BadgeIconPosition,
  BadgeOptions,
  BadgeShape,
  BadgeSize,
} from "@fluent-ui-sdk/primitives/badge";
