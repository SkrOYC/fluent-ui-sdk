import { Directive, input } from "@angular/core";
import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "@ui-sdk/angular/avatar";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

@Directive({
  selector: "[fluentAvatar]",
  standalone: true,
  hostDirectives: [
    {
      directive: UiAvatar,
      inputs: ["debug"],
      outputs: ["loadingStatusChange", "beforeLoadingStatusChange"],
    },
  ],
  host: {
    "[attr.data-fluent]": "'avatar'",
    "[attr.data-shape]": "shape()",
    "[attr.data-size]": "size()",
    "[attr.data-color]": "color()",
    "[attr.data-active]": "active()",
  },
})
export class Avatar {
  readonly shape = input<AvatarShape>("circular");
  readonly size = input<AvatarSize>(32);
  readonly color = input<AvatarColor>("neutral");
  readonly active = input<AvatarActive>("unset");
}

export { AvatarFallback, AvatarImage };
export type {
  AvatarFallbackProps,
  AvatarLoadingStatus,
  AvatarLoadingStatusChange,
  AvatarLoadingStatusChangeReason,
  AvatarOptions,
  AvatarPrimitive,
  AvatarState,
} from "@ui-sdk/angular/avatar";
