import {
  booleanAttribute,
  Directive,
  inject,
  input,
  numberAttribute,
  output,
} from "@angular/core";
import type { ChangeDetails } from "@ui-sdk/core";
import {
  overflow,
  type OverflowAxis,
  type OverflowChangeReason,
  type OverflowDirection,
} from "@fluent-ui-sdk/primitives/overflow";
import { usePart, usePrimitive } from "@ui-sdk/angular/primitive";

@Directive({
  selector: "[fluentOverflow]",
  exportAs: "fluentOverflow",
  standalone: true,
})
export class Overflow {
  readonly overflowAxis = input<OverflowAxis>("horizontal");
  readonly overflowDirection = input<OverflowDirection>("end");
  readonly minimumVisible = input(0, { transform: numberAttribute });
  readonly padding = input(10, { transform: numberAttribute });
  readonly overflowingIds = input<readonly string[] | undefined>(undefined);
  readonly defaultOverflowingIds = input<readonly string[] | undefined>(
    undefined,
  );
  readonly label = input<string>("Overflow container");

  readonly overflowingIdsChange = output<{
    ids: readonly string[];
    details: ChangeDetails<OverflowChangeReason>;
  }>();

  readonly handle = usePrimitive(overflow, () => ({
    overflowAxis: this.overflowAxis(),
    overflowDirection: this.overflowDirection(),
    minimumVisible: this.minimumVisible(),
    padding: this.padding(),
    overflowingIds: this.overflowingIds(),
    defaultOverflowingIds: this.defaultOverflowingIds(),
    label: this.label(),
    onOverflowingIdsChange: (ids, details) =>
      this.overflowingIdsChange.emit({ ids, details }),
  }));

  readonly state = usePart(this.handle, "root").state;
}

@Directive({
  selector: "[fluentOverflowItem]",
  standalone: true,
})
export class OverflowItem {
  private readonly root = inject(Overflow);
  readonly value = input<string | undefined>(undefined);
  readonly priority = input<number | undefined, unknown>(undefined, {
    transform: (val: unknown) =>
      val === undefined || val === null || val === ""
        ? undefined
        : numberAttribute(val),
  });
  readonly groupId = input<string | undefined>(undefined);
  readonly pinned = input(false, { transform: booleanAttribute });

  readonly state = usePart(this.root.handle, "item", () => ({
    value: this.value(),
    priority: this.priority(),
    groupId: this.groupId(),
    pinned: this.pinned(),
  })).state;
}

@Directive({
  selector: "[fluentOverflowDivider]",
  standalone: true,
})
export class OverflowDivider {
  private readonly root = inject(Overflow);
  readonly value = input<string | undefined>(undefined);
  readonly groupId = input<string | undefined>(undefined);

  readonly state = usePart(this.root.handle, "divider", () => ({
    value: this.value(),
    groupId: this.groupId(),
  })).state;
}

@Directive({
  selector: "[fluentOverflowMenuTrigger]",
  standalone: true,
})
export class OverflowMenuTrigger {
  private readonly root = inject(Overflow);
  readonly state = usePart(this.root.handle, "menu-trigger").state;
}

export type {
  OverflowAxis,
  OverflowChangeReason,
  OverflowDirection,
  OverflowDividerProps,
  OverflowItemProps,
  OverflowOptions,
  OverflowPrimitive,
  OverflowState,
} from "@fluent-ui-sdk/primitives/overflow";
