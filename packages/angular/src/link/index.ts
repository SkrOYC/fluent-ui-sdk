import { Directive, computed, inject, input } from "@angular/core";
import { Button as UiButton } from "@ui-sdk/angular/button";

export type LinkAppearance = "default" | "subtle";

@Directive({
  selector: "[fluentLink]",
  exportAs: "fluentLink",
  hostDirectives: [
    {
      directive: UiButton,
      inputs: ["disabled", "focusableWhenDisabled", "pendingAnnouncement"],
      outputs: ["action"],
    },
  ],
  host: {
    "data-fluent": "link",
    "[attr.data-appearance]": "appearance()",
    "[attr.data-inline]": "inline() ? 'true' : null",
    "[attr.href]": "resolvedHref()",
    "[attr.target]": "target() ?? null",
    "[attr.rel]": "rel() ?? null",
    "[attr.role]": "resolvedRole()",
    "[attr.aria-disabled]": "uiButton.disabled() ? 'true' : null",
    "(click)": "onHostClick($event)",
  },
})
export class Link {
  readonly appearance = input<LinkAppearance>("default");
  readonly inline = input<boolean>(false);
  readonly href = input<string | undefined>(undefined);
  readonly target = input<string | undefined>(undefined);
  readonly rel = input<string | undefined>(undefined);
  protected readonly uiButton = inject(UiButton, { self: true });
  protected readonly resolvedHref = computed(() =>
    this.uiButton.disabled() ? null : (this.href() ?? null),
  );
  protected readonly resolvedRole = computed(() =>
    this.href() !== undefined && this.uiButton.disabled() ? "link" : null,
  );
  protected onHostClick(event: MouseEvent): void {
    if (this.href() !== undefined && this.uiButton.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
