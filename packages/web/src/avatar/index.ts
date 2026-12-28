import "@ui-sdk/web/avatar";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

export function applyFluentAvatar(
  el: HTMLElement,
  options: {
    shape?: AvatarShape;
    size?: AvatarSize;
    color?: AvatarColor;
    active?: AvatarActive;
  } = {},
): void {
  el.setAttribute("data-fluent", "avatar");
  el.setAttribute("data-shape", options.shape ?? "circular");
  el.setAttribute("data-size", String(options.size ?? 32));
  el.setAttribute("data-color", options.color ?? "neutral");
  el.setAttribute("data-active", options.active ?? "unset");
}

export type {
  AvatarEvents,
  AvatarFallbackProps,
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeReason,
  AvatarOptions,
  AvatarPrimitive,
  AvatarState,
  UiAvatarElement,
} from "@ui-sdk/web/avatar";
