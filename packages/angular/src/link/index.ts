import { Directive, input } from "@angular/core";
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
  },
})
export class Link {
  readonly appearance = input<LinkAppearance>("default");
  readonly inline = input<boolean>(false);
}
