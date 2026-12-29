import { resolveAvatarColorfulPalette } from "@fluent-ui-sdk/primitives/avatar";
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
    name?: string;
  } = {},
): void {
  const color = options.color ?? "neutral";
  const ariaLabel = el.getAttribute("aria-label") ?? undefined;
  const resolvedLabel = ariaLabel ?? options.name;
  const seed = options.name ?? ariaLabel;
  const palette = color === "colorful" ? resolveAvatarColorfulPalette(seed) : undefined;

  el.setAttribute("data-fluent", "avatar");
  el.setAttribute("data-shape", options.shape ?? "circular");
  el.setAttribute("data-size", String(options.size ?? 32));
  el.setAttribute("data-color", color);
  if (palette) {
    el.setAttribute("data-color-palette", palette);
  } else {
    el.removeAttribute("data-color-palette");
  }
  el.setAttribute("data-active", options.active ?? "unset");
  if (resolvedLabel) {
    if (!el.hasAttribute("aria-label")) {
      el.setAttribute("aria-label", resolvedLabel);
    }
    if (!el.hasAttribute("role")) {
      el.setAttribute("role", "img");
    }
  }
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
