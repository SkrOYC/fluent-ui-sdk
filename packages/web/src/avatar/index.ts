import { resolveAvatarColorfulPalette } from "@fluent-ui-sdk/primitives/avatar";
import "@ui-sdk/web/avatar";

export type AvatarShape = "circular" | "square";
export type AvatarColor = "neutral" | "brand" | "colorful";
export type AvatarActive = "active" | "inactive" | "unset";
export type AvatarSize = 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

const managedAriaLabel = new WeakMap<HTMLElement, string>();
const managedRole = new WeakSet<HTMLElement>();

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
  const currentAriaLabel = el.getAttribute("aria-label") ?? undefined;
  const lastManagedLabel = managedAriaLabel.get(el);
  const isLabelManaged = lastManagedLabel !== undefined && currentAriaLabel === lastManagedLabel;
  if (!isLabelManaged && lastManagedLabel !== undefined) {
    managedAriaLabel.delete(el);
  }
  const externalAriaLabel = isLabelManaged ? undefined : currentAriaLabel;
  const resolvedLabel = externalAriaLabel ?? options.name;
  const seed = options.name ?? externalAriaLabel;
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

  if (options.name) {
    if (!externalAriaLabel) {
      el.setAttribute("aria-label", options.name);
      managedAriaLabel.set(el, options.name);
    }
  } else if (isLabelManaged) {
    el.removeAttribute("aria-label");
    managedAriaLabel.delete(el);
  }

  if (resolvedLabel) {
    if (!el.hasAttribute("role") || managedRole.has(el)) {
      el.setAttribute("role", "img");
      managedRole.add(el);
    }
  } else if (managedRole.has(el)) {
    el.removeAttribute("role");
    managedRole.delete(el);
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
